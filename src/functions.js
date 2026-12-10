import fs from 'fs';
import { promises as fsPromises } from 'fs';
import { dirname as pathDirname, resolve as pathResolve } from 'path';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import EventEmitter from 'events';

// Writes to the same file wait for each other, shared by all instances of Functions
const writeQueues = new Map();

const queueWrite = async (path, task) => {
    const previous = writeQueues.get(path) ?? Promise.resolve();
    const current = previous.catch(() => { }).then(task);
    writeQueues.set(path, current);
    try {
        await current;
    } finally {
        if (writeQueues.get(path) === current) writeQueues.delete(path);
    }
};

// A file can be a symlink (e.g. moved to a RAM disk), the file it points to is written so the link stays
const resolveTarget = async (path) => {
    try {
        return await fsPromises.realpath(path);
    } catch {
        try {
            return pathResolve(pathDirname(path), await fsPromises.readlink(path));
        } catch {
            return path;
        }
    }
};
const execPromise = promisify(exec);
const access = fs.promises.access;

class Functions extends EventEmitter {
    constructor(logWarn, logError, logDebug) {
        super();
        this.logWarn = logWarn;
        this.logError = logError;
        this.logDebug = logDebug;
    }

    async saveData(path, data, stringify = true) {
        try {
            data = stringify ? JSON.stringify(data, null, 2) : data;

            // Messages from the device can come at the same time, parallel writes of one file mix their content,
            // so the writes are queued and each one goes to a temporary file that replaces the file when it is complete
            await queueWrite(path, async () => {
                const targetPath = await resolveTarget(path);
                const tempPath = `${targetPath}.tmp`;
                await fsPromises.writeFile(tempPath, data);
                await fsPromises.rename(tempPath, targetPath);
            });
            return true;
        } catch (error) {
            throw new Error(`Save data error: ${error}`);
        }
    }

    async readData(path, parseJson = false) {
        try {
            const data = await fsPromises.readFile(path, 'utf8');

            if (parseJson) {
                if (!data.trim()) {
                    // Empty file when expecting JSON
                    return null;
                }
                try {
                    return JSON.parse(data);
                } catch (jsonError) {
                    throw new Error(`JSON parse error in file "${path}": ${jsonError.message}`);
                }
            }

            // For non-JSON, just return file content (can be empty string)
            return data;
        } catch (error) {
            if (error.code === 'ENOENT') {
                // File does not exist
                return null;
            }
            // Preserve original error details
            const wrappedError = new Error(`Read data error for "${path}": ${error.message}`);
            wrappedError.original = error;
            throw wrappedError;
        }
    }

    isValidValue(v) {
        return v !== undefined && v !== null && !(typeof v === 'number' && Number.isNaN(v));
    }

    convertValue(v) {
        let parsedValue = v;
        if (v === "True") parsedValue = true;
        else if (v === "False") parsedValue = false;
        else if (!isNaN(v) && v !== "") parsedValue = Number(v);
        return parsedValue;
    }

    parseArrayNameValue(data) {
        if (!Array.isArray(data)) return {};

        return Object.fromEntries(
            data.map(({ name, value }) => {
                const parsedValue = this.convertValue(value);
                return [name, parsedValue];
            })
        );
    }

    //returns only the payload keys whose value differs from the matching PascalCase field in current device state
    filterChanges(payload, current) {
        if (!payload || typeof payload !== 'object' || !current) return { ...payload };

        const changes = {};
        for (const [key, value] of Object.entries(payload)) {
            if (value === undefined) continue;
            const pascalKey = key.charAt(0).toUpperCase() + key.slice(1);
            if (current[pascalKey] !== value) changes[key] = value;
        }

        return changes;
    }

    //true if at least one key in payload differs from the matching PascalCase field in current device state
    hasChanges(payload, current) {
        return Object.keys(this.filterChanges(payload, current)).length > 0;
    }

    toPascalCaseKeys(object) {
        if (object !== null && typeof object === 'object') {
            return Object.fromEntries(
                Object.entries(object)
                    .filter(([, value]) => value !== undefined)
                    .map(([key, value]) => [
                        key.charAt(0).toUpperCase() + key.slice(1),
                        this.toPascalCaseKeys(value)
                    ])
            );
        }

        return object;
    }

    async adjustTempProtection(currentMin, currentMax, value, type, minRangeMin, maxRangeMin, minRangeMax, maxRangeMax) {
        let min = currentMin;
        let max = currentMax;

        if (type === "min") {
            min = Math.min(Math.max(value, minRangeMin), maxRangeMin);

            if (min > currentMin && max - min < 2) {
                max = Math.min(min + 2, maxRangeMax);

                // jeśli max uderza w górną granicę → obniż min o 2
                if (max === maxRangeMax && max - min < 2) {
                    min = Math.max(min - 2, minRangeMin);
                }

                return { min, max };
            }

            // min maleje → zwracamy tylko min
            return { min, max };
        }

        if (type === "max") {
            max = Math.min(Math.max(value, minRangeMax), maxRangeMax);

            if (max < currentMax && max - min < 2) {
                min = Math.max(max - 2, minRangeMin);

                // jeśli min uderza w dolną granicę → podbij max o 2
                if (min === minRangeMin && max - min < 2) {
                    max = Math.min(max + 2, maxRangeMax);
                }

                return { min, max };
            }

            // max rośnie → zwracamy tylko max
            return { min, max };
        }

        return { min, max };
    }
}

export default Functions