# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Important changes

- v0.1.x The old plugin and config need to be first removed from Homebridge and HomeKit and added again.
- v0.4.0 Main control mode, buttons and presets need to be configured again!!!
- v1 After update to v1 and above from v0 the devices need to be added to the Home app again and the old unresponsive remove!!! This devices will be removed from all automations and scenes!!!
- v2 After update to v2 from v1 only RESTFull and MQTT config settings need to be updated in config.
  - v2.4 and above require upcomming homebridge v2
- v3 After update to v3 the plugin need to be configured using Homebridge UI.
  - do not configure it manually, always using Homebridge UI
  - required Homebridge v2.0.0 and above
- v4 Added support for MELCloud Home.
  - v4.1 Changed accessory category for ATA devices, required add accessory to KomeKit again
  - v4.6 Added support for Homebridge UI >= v5.13.0
  - v4.11.0 Changed RotationSpeed range for ATA/ERV (Auto moved to the top slot, 0 is now "off" only), if Home still shows the old range, remove and re-add the accessory

## Warning

- For plugin < v4.6.0 use Homebridge UI <= v5.5.0
- For plugin >= v4.6.0 use Homebridge UI >= v5.13.0

## [4.14.9] - (29.12.2026)

### Changes

- fixed: the settings page waited until `Request timed out` when the server of the settings page could not write `_result.json`, the page now also uses the direct response of the server, whichever comes first
- the server of the settings page logs once when it cannot write `_result.json`
- fixed: Home Assistant MQTT Discovery had no `cool` mode for MELCloud air conditioners, MELCloud sends `CanCool` and no `ModelSupportsCool`, cooling now comes from `ModelSupportsCool`, then `CanCool`, MELCloud Home still uses `HasCoolOperationMode`

## [4.14.9-beta.0] - (19.12.2026)

### Changes

- fixed: the settings page waited until `Request timed out` when the server of the settings page could not write `_result.json`, the page now also uses the direct response of the server, whichever comes first
- the server of the settings page logs once when it cannot write `_result.json`

## [4.14.8] - (17.12.2026)

### Changes

- fixed: the log showed `asset not found: _result.json` several times while the settings page was logging in, the settings page server now writes an empty result when it starts, it also removes the result of the previous session

## [4.14.7] - (17.12.2026)

### Changes

- fixed: the plugin and its settings page failed to start with `SyntaxError: The requested module 'http-cookie-agent/http' does not provide an export named 'HttpCookieAgent'`, version 8.0.1 of `http-cookie-agent` (used by `axios-cookiejar-support`) can no longer be imported as an ES module, the working version 8.0.0 is now pinned

## [4.14.6] - (17.12.2026)

### Changes

- Node.js 22.12 or newer is required, Node.js 20 is no longer supported
- dependencies updated to the latest versions

## [4.14.5] - (10.12.2026)

### Changes

- fixed: a saved file that is a symlink (for example moved to a RAM disk) was replaced by a normal file since the previous version, the file the link points to is now written and the link stays

## [4.14.4] - (10.12.2026)

### Changes

- fixed: a saved file (for example the list of inputs) could be damaged when two messages saved it at the same time, then the plugin could not start and logged a JSON parse error, the writes of one file are now queued and each one replaces the file only when it is complete

## [4.14.3] - (18.11.2026)

### Changes

- fixed: the RESTFul server tries again every 10 seconds when its port cannot be opened at the start of the plugin, a server that starts later is used by the running device
- fixed: MQTT does not queue the messages while the broker is not connected, the plugin stops to publish when the connection to the broker is lost and starts again after it is connected
- updated: dependencies, axios, ws, tough-cookie and @homebridge/plugin-ui-utils to the latest versions

## [4.14.2] - (04.11.2026)

### Changes

- updated: dependencies, @homebridge/plugin-ui-utils, axios, express, mqtt and ws to the latest versions

## [4.14.1] - (29.10.2026)

### Changes

- fixed: security, updated the locked versions of proxy-addr, follow-redirects and ip-address to fix the vulnerabilities reported by Dependabot

## [4.14.0] - (18.10.2026)

### Changes

- added: MELCloud Home, outdoor temperature sensor for Air Conditioner (ATA) from the trend summary report, because the status of the unit does not contain the outdoor temperature
  - the sensor is created when `Outdoor Temperature Sensor` is enabled and the unit has an outdoor reading in the report, the report is read every 30 minutes
  - the report is updated only while the unit is running, so the sensor keeps the last known value when the unit is off
  - units without an outdoor reading, for example multi split systems, stay without the sensor

## [4.13.2] - (17.10.2026)

### Changes

- fixed: Config UI, the error shown after a failed Login and Sync was an empty object `{}`, now the real error message is shown

## [4.13.1] - (29.09.2026)

### Changes

- fixed: MQTT, when the broker was not running yet at the start of Homebridge the device never published over MQTT and the Home Assistant discovery was not set up until a restart. The device now starts publishing and sets up the discovery as soon as the broker comes online
- fixed: Home Assistant discovery, the config and the state are published again after a restart of the broker, a broker without persistence loses the retained messages

## [4.13.0] - (24.09.2026)

### Changes

- added: HA Discovery, device locks as one `select` in the device configuration
  - Air Conditioner (MELCloud only): `Off`, `Power`, `Mode`, `Mode Power`, `Temp`, `Temp Power`, `Temp Mode`, `All`
  - Heat Pump: `Off`, `Zone 1`, `Zone 1 Zone 2`, `Zone 1 Water`, `Zone 2`, `Zone 2 Water`, `Water`, `All` (zone locks MELCloud only)
- added: RESTFul request rate limit, 600 requests per minute per client and at most 1000 clients per minute, answered with `429` and `Retry-After`, one log warning per client and minute. Replaces the approach proposed in #261 which blocked clients polling faster than every 0.6 s, kept every client address forever and logged every rejected request
- fix: HA Discovery, vertical vane (`swing_mode`) was not shown when the device reports `AirDirectionFunction: false` (the i-See air direction function, not the vane). It is now shown whenever the device reports a vertical vane position
- fix: MELCloud (classic) any setting change (temperature, fan speed, vane, mode, locks, hot water...) switched an OFF device ON. Since v4.7.9 every command was sent with a forced `Power: true` and the Power effective flag. Now only an explicit `Power` command changes the power state, like before v4.7.9 when the current power state was sent
- readme update

## [4.12.0] - (23.09.2026)

### Changes

- added: Home Assistant MQTT discovery (`HA Discovery` option in the MQTT section), using the built-in Home Assistant MQTT integration
  - Air Conditioner as `climate` with modes, target and room temperature, action, fan speed, vertical and horizontal vane
  - Heat Pump zones as `climate` with presets Room / Flow / Curve, hot water tank as `water_heater` with heat pump / eco / high demand modes
  - Energy Recovery Ventilation as `fan` with speed and Lossnay / Bypass / Auto presets
- added: MQTT availability topic (`<prefix>/Availability`, retained `online` / `offline` last will) when HA Discovery is enabled
- readme update
- sample config update

## [4.11.3] - (23.09.2026)

### Changes

- readme update, added `mqtt.protocolVersion`
- sample config update, added `restFul.token` and `mqtt.protocolVersion`

## [4.11.2] - (23.09.2026)

### Changes

- added: optional RESTful access `Token`. When set, every request (GET and POST) must send the header `Authorization: Bearer <token>`, otherwise the server responds `401`. Leaving it empty keeps the previous behaviour, so existing configs keep working
- readme update

## [4.11.1] - (23.09.2026)

### Changes

- fix: [#259](https://github.com/grzegorz914/homebridge-melcloud-control/issues/259) - turning ON an ATA/ERV unit from Apple Home could silently override Auto fan speed with a fixed speed. Apple Home's combined HeaterCooler dial sends a stray RotationSpeed value together with Active on every power-on, and Auto (raw `0`) shared the same dial position as "off". `MelCloudAta`/`MelCloudAtw`/`MelCloudErv` `send()` now diffs the outgoing command against live device state and only sends fields that actually changed, and RotationSpeed for ATA/ERV is remapped so `0` is reserved exclusively for "off" (matching HomeKit's own dial semantics), with Auto moved to the top slot past the highest real speed
- fix: ERV RotationSpeed `onGet` read `this.accessory.fanSpeed`, a field that was never populated (only `currentFanSpeed` was set), so the characteristic never reported a value
- changed: `MelCloudAtw.send()` now diffs against live device state the same way as ATA/ERV and rebuilds `EffectiveFlags` from only the fields that actually changed (using `+` rather than `|` to combine bits, since some HeatPump flags exceed 32 bits and would silently truncate under bitwise OR in JS)
- cleanup: removed the now-redundant explicit `EffectiveFlags` arguments passed from `deviceata.js`/`deviceatw.js`/`deviceerv.js` to `send()`. The value is fully recomputed from the changed payload keys, so the caller-supplied numeric flag was dead code. The special string flags (`'account'`, `'frostprotection'`, `'overheatprotection'`, `'holidaymode'`, `'schedule'`, `'scene'`) are unaffected
- fix: ATW classic MELCloud `HolidayMode` changes were missing a matching bit in the rebuilt `EffectiveFlags` table, so the mode change would not have been applied
- bump dependencies
- cleanup
- readme update

## [4.10.19] - (13.09.2026)

### Changes

- fix: MQTT client had `protocolVersion: 5` hardcoded, so brokers that only support MQTT 3.1.1 (e.g. the ioBroker MQTT adapter) accepted the TCP connection, failed the handshake, and got disconnected every second forever, with nothing published and no error logged; added a `Protocol Version` option (5.0 / 3.1.1) in the MQTT section, and a one-time warning if no successful connection is established within 30 seconds
- bump dependencies

## [4.10.18] - (17.06.2026)

### Changes

- fix: [#256](https://github.com/grzegorz914/homebridge-melcloud-control/issues/256)
- bump dependencies

## [4.10.14] - (17.06.2026)

### Changes

- fix: [#251](https://github.com/grzegorz914/homebridge-melcloud-control/issues/251)

## [4.10.13] - (04.06.2026)

### Fixed

- RESTful / MQTT: after a network or power restart, the REST server returned `"This data is not available at this time."` for all endpoints and never recovered without a manual plugin restart; root cause: each retry attempt created a new Express server on the same port — the second and subsequent servers silently failed to bind (port already in use, no error handler), leaving `restFulConnected = false`, so all `update()` calls were skipped even after the device successfully reconnected; fixed by creating RestFul/MQTT instances lazily per device on the first successful `registerDevice` call and reusing them across all retry attempts via a `deviceStates` Map; the `'set'` handler is attached once via an `activeDevice` reference updated only after a successful connect; applies to DeviceAta, DeviceAtw and DeviceErv

## [4.10.12] - (28.05.2026)

### Changes

- fix: plugin config UI — Connect to MELCloud spinner no longer hangs indefinitely
- fix: server responses now delivered via HTTP file polling, bypassing unreliable Socket.IO server→client channel in Homebridge Config UI

## [4.10.9] - (28.05.2026)

### Changes

- fix ATA HeaterCooler Active.onSet now includes current OperationMode (EffectiveFlags: PowerOperationMode) when powering on, preventing MELCloud from resetting the operation mode to Auto when iOS sends a spurious Active=1 alongside a fan speed change
- fix ATA and ERV RotationSpeed characteristic scaled to 0-100 HomeKit range instead of raw 0-N; GET scales raw fan speed to percentage (level 1 of 5 → 20%), SET reverse-maps percentage back to raw level, setProps maxValue set to 100 with minStep = 100/numberOfFanSpeeds so the slider snaps to clean positions

## [4.10.8] - (24.05.2026)

### Changes

- fix RESTFul port never correctly delivered to device handlers: index.js was mutating the shared account.restFul object instead of creating a per-device copy, leaving device.restFul undefined and causing a TypeError crash in externalIntegrations() for any device with RESTFul enabled
- fix ATA button sensor services created with the device service name instead of the button-specific name, causing all button sensors to share an identical display name
- fix missing logDebug guard on ATA button sensor service debug emit
- fix temperature characteristics returning values below their configured minimum (Math.max clamp applied to onGet handlers for CoolingThresholdTemperature, HeatingThresholdTemperature and TargetTemperature in ATA, ATW and ERV)
- bump axios 1.16.0 → 1.16.1
- bump ws 8.20.0 → 8.21.0

## [4.10.7] - (11.05.2026)

### Changes

- fix WebSocket 404 error crashing child bridge: checkDevicesListWithRetry now treats HTTP 404/5xx as retryable, ImpulseGenerator callback wrapped in try/catch to prevent unhandled rejection
- fix ERV SetTemperature commands sent Power-only effectiveFlags (Ventilation.EffectiveFlags.SetTemperature was undefined, now 16)
- fix ERV NightPurgeMode command sent Power-only effectiveFlags (Ventilation.EffectiveFlags.NightPurgeMode was undefined, now 32)
- fix ATW preset apply sent Power-only effectiveFlags (HeatPump.EffectiveFlags.Presets was undefined, now covers all preset payload fields)

## [4.10.5] - (08.05.2026)

### Changes

- fix RESTFul and MQTT set commands not working after externalIntegrations refactor (missing deviceData argument)
- fix ATW SetTemperatureZone1 sending wrong EffectiveFlag (was SetTemperatureZone2)
- fix ATW ProhibitZone1/ProhibitZone2 referencing undefined EffectiveFlags (now ProhibitHeatingZone1/ProhibitHeatingZone2)
- fix ATW holiday mode button TypeError for MELCloud Home (payload.holidayMode.enabled → payload.enabled)
- fix ATW Zone 2 thermostat target operation mode using operationModeZone1 instead of operationModeZone2
- fix ATW button state update using wrong mode numbers for Zone 1 and Hot Water (modes 20-50 were swapped)
- fix ATW Holiday button state never updating (case 53 → case 3)
- fix typos in debug log messages

## [4.10.2] - (18.04.2026)

### Changes

- fix [#243](https://github.com/grzegorz914/homebridge-melcloud-control/issues/243)
- cleanup

## [4.10.1] - (17.04.2026)

### Changes

- fix RESTFul port assigned
- stability and performance improvements
- cleanup

## [4.10.0] - (16.04.2026)

### Changes

- added web socket for real time data update with MELCloud Home
- cleanup

## [4.9.1] - (15.04.2026)

### Changes

- fix scene and shedule enable/disable for MELCloud Home

## [4.9.0] - (15.04.2026)

### Changes

- refactor MELCloud Home to use Bearer token for authentication instead of cookies, fix [#240]
- bump dependencies
- cleanup

## [4.8.7] - (10.04.2026)

### Changes

- refactor connect manager
- cleanup

## [4.8.4] - (22.03.2026)

### Changes

- fix report correct fan mode fter power ON with HK
- fix wide vane support
- cleanup payload before send
- bump dependencies
- cleanup

## [4.8.3] - (17.03.2026)

### Changes

- fix fan mode control and display
- fix account disable
- bump dependencies
- redme update
- cleanup

## [4.8.0] - (23.02.2026)

### Changes

- add support to update room temperature over MQTT or RESTFul, fix [#238](https://github.com/grzegorz914/homebridge-melcloud-control/issues/238)
- bump dependencies
- config schema updated
- redme update
- cleanup

## [4.7.10] - (19.02.2026)

### Changes

- fix [#237](https://github.com/grzegorz914/homebridge-melcloud-control/issues/237)
- bump dependencies
- config schema updated
- redme update
- cleanup

## [4.7.9] - (18.02.2026)

### Changes

- fix wrong display zone 2 for ATW (MELCloud Home)
- fix set ATW different params
- fix get and report wrong ATW modes
- external integration MQTT and RESTFul updated
- bump dependencies
- config schema updated
- redme update
- cleanup

## [4.7.8] - (02.02.2026)

### Changes

- fix [#236](https://github.com/grzegorz914/homebridge-melcloud-control/issues/236)
- cleanup

## [4.7.7] - (01.02.2026)

### Changes

- fix frost protection characteristics current temp update for ATW
- cleanup

## [4.7.6] - (31.01.2026)

### Changes

- stability and performance improvements
- cleanup

## [4.7.5] - (30.01.2026)

### Changes

- stability and performance improvements
- cleanup

## [4.7.4] - (29.01.2026)

### Changes

- fix ATW Zone 2
- cleanup

## [4.7.3] - (29.01.2026)

### Changes

- fix [#235](https://github.com/grzegorz914/homebridge-melcloud-control/issues/235)
- fix 2 [#233](https://github.com/grzegorz914/homebridge-melcloud-control/issues/233)
- fix ATW set temperature for Z1 and Z2
- fix ATW zone operatin mode
- config schema updated
- other fixes for ATA, ATW, ERV
- cleanup

## [4.7.2] - (29.01.2026)

### Changes

- fix zone2 for ATW devices
- constants updated
- log info updated
- bump dependencies
- cleanup

## [4.7.1] - (27.01.2026)

### Changes

- add falback to power for unit status in melcloud home
- constants updated
- cleanup

## [4.7.0] - (27.01.2026)

### Changes

- add support for ATW, fix [#233](https://github.com/grzegorz914/homebridge-melcloud-control/issues/233), thanks @bastienb99
- fix [#232](https://github.com/grzegorz914/homebridge-melcloud-control/issues/232)
- prevent login to melcloud if account type is set to disable
- config schema updated
- bump dependencies
- cleanup

## [4.6.6] - (23.01.2026)

### Changes

- fix devices array initialization from UI on first run, fix [#231](https://github.com/grzegorz914/homebridge-melcloud-control/issues/231)
- config schema updated
- bump dependencies
- cleanup

## [4.6.4] - (10.01.2026)

### Changes

- config schema updated
- fix hide log success and dev info
- bump dependencies
- cleanup

## [4.6.3] - (01.01.2026)

### Changes

- config schema updated
- cleanup

## [4.6.2] - (01.01.2026)

### Changes

- improvement support of Homebridge UI >= v5.13.0
- config schema updated
- redme updated
- cleanup

## [4.6.1] - (29.12.2025)

### Changes

- config schema updated
- redme updated
- cleanup

## [4.6.0] - (28.12.2025)

### Changes

- added support for Homebridge UI >= v5.13.0, [#228](https://github.com/grzegorz914/homebridge-melcloud-control/issues/228)
- config schema updated
- redme updated
- cleanup

## [4.5.7] - (24.12.2025)

### Changes

- fix [#229](https://github.com/grzegorz914/homebridge-melcloud-control/issues/229)
- cleanup

## [4.5.6] - (22.12.2025)

### Changes

- improvements of arch detection
- fix install chrome browser for docker image
- cleanup

## [4.5.5] - (21.12.2025)

### Changes

- fix characteristics warning in Thermostat mode if frost protection active
- fix device type shows undefined
- config schema updated
- redme updated
- cleanup

## [4.5.4] - (19.12.2025)

### Changes

- MELCLoud, fix[#227](https://github.com/grzegorz914/homebridge-melcloud-control/issues/227)

## [4.5.3] - (19.12.2025)

### Changes

- MELCLoud Home, fix[#227](https://github.com/grzegorz914/homebridge-melcloud-control/issues/227)

## [4.5.0] - (19.12.2025)

### Changes

- stability and performance improvements
- remove oldnot existed presets, schedules, scenes fom config during (Connect To Melcloud)
- bump dependencies
- config schema updated
- redme updated
- cleanup

## [4.4.0] - (10.12.2025)

### Changes

- added possibility to set frost protection min/max temperaure (ATA, ATW)
- added possibility to set overheat protection min/max temperture (ATA)
- stability and performance improvements
- moved MQTT to v5
- bump dependencies
- cleanup

## [4.3.11] - (07.12.2025)

### Changes

- stability and performance improvements
- bump dependencies
- cleanup

## [4.3.9] - (01.12.2025)

### Changes

- stability and performance improvements
- fix vane H/V display wrong state
- cleanup

## [4.3.8] - (29.11.2025)

### Changes

- display warning if device is disabled in config
- display warning if device not exist in MELCLoud and is configured in config
- cleanup

## [4.3.7] - (28.11.2025)

### Changes

- fix operation mode FAN and AUTO for MELCloud Home ATA
- stability and performance improvements
- config schema updated
- cleanup

## [4.3.5] - (24.11.2025)

### Changes

- removed device refresh time settings
- stability and performance improvements
- redme updated
- cleanup

## [4.3.4] - (23.11.2025)

### Changes

- fix account monitoring start
- stability improvements
- cleanup

## [4.3.3] - (22.11.2025)

### Changes

- fix [#224](https://github.com/grzegorz914/homebridge-melcloud-control/issues/224)
- fix presets report wrong state
- fix schedules assign to the config
- stability improvements
- bump dependencies
- cleanup

## [4.3.2] - (21.11.2025)

### Changes

- stability improvements
- cleanup

## [4.3.0] - (20.11.2025)

### Changes

- use web socket for Real Time communication with MELCloud Home
- cleanup

## [4.2.8] - (18.11.2025)

### Changes

- added option to set only switch for presets, scenes, schedules or buttons
- readme updated
- cleanup

## [4.2.7] - (18.11.2025)

### Changes

- fix [#220](https://github.com/grzegorz914/homebridge-melcloud-control/issues/220)

## [4.2.6] - (18.11.2025)

### Changes

- stability improvements of RESTFul and MQTT start
- cleanup

## [4.2.5] - (17.11.2025)

### Changes

- fix device control stop working after some time
- fix device state not refresh
- updated presets, schedules and scenes characteristics
- stability and performance improvements
- config schema updated
- readme updated
- cleanup

## [4.2.3] - (15.11.2025)

### Changes

- added scenes support for MELCloud Home
- fix some issues
- stability and performance improvements
- config schema updated
- readme updated
- cleanup

## [4.2.2] - (14.11.2025)

### Changes

- added in standby mode sensor
- fix device control after some time
- added connect sensor
- config schema updated
- readme updated
- cleanup

## [4.2.1] - (13.11.2025)

### Changes

- RESTFul and MQTT update for MELCloud Home
- bump dependencies
- config schema updated
- readme updated
- cleanup

## [4.2.0] - (13.11.2025)

### Changes

- initial support for MELCloud Home ATW device
- added frost protection control for MELCloud Home ATA device
- added overheat protection control for MELCloud Home ATA device
- added holiday mode control MELCloud Home ATA, ERV, ATW devices
- config schema updated
- readme updated
- cleanup

## [4.1.2] - (11.11.2025)

### Changes

- fix [#218](https://github.com/grzegorz914/homebridge-melcloud-control/issues/218)
- added schedules support for MELCLoud Home ATA devices
- config schema updated
- readme updated
- cleanup

## [4.1.1] - (10.11.2025)

### Changes

- added shedule sensor for MELCLoud Home ATA devices
- config schema updated
- readme updated
- cleanup

## [4.1.0] - (10.11.2025)

### Changes

- changed accessory category for ATA devices, required add accessory to KomeKit again
- added frost protection sensor for MELCLoud Home ATA devices
- added overheat protection sensor for MELCLoud Home ATA devices
- added holiday mode sensor for MELCLoud Home ATA devices
- config schema updated
- readme updated
- cleanup

## [4.0.3] - (08.11.2025)

### Changes

- fix ATW and ERV for old MELCloud
- bump dependencies
- readme updated
- cleanup

## [4.0.2] - (06.11.2025)

### Changes

- fix RESTFul extrnal integration for MELCloud Home devices
- readme updated
- cleanup

## [4.0.1] - (06.11.2025)

### Changes

- fix start error for old MELCLoud after update
- bump dependencies
- redme updated
- cleanup

## [4.0.0] - (05.11.2025)

### Changes

- added support for MELCloud Home ATA devices [#215](https://github.com/grzegorz914/homebridge-melcloud-control/issues/215)
- added error sensor
- config schema updated
- redme updated
- cleanup

## [3.9.5] - (02.09.2025)

### Changes

- fix ERV start error

## [3.9.4] - (02.09.2025)

### Changes

- fix [#213](https://github.com/grzegorz914/homebridge-melcloud-control/issues/213)

## [3.9.0] - (18.08.2025)

### Changes

- Config UI CONECT TO MELCLOUD updated
  - automayically remove devices not existed in melcloud
  - show/hide password

- cleanup

## [3.8.14] - (26.06.2025)

### Changes

- fix [#199](https://github.com/grzegorz914/homebridge-melcloud-control/issues/199)
- fix [#205](https://github.com/grzegorz914/homebridge-melcloud-control/issues/205)
- RESTFul code refactor

## [3.8.13] - (26.06.2025)

### Changes

- fix [#206](https://github.com/grzegorz914/homebridge-melcloud-control/issues/206)

## [3.8.6] - (24.05.2025)

### Changes

- fix [#200](https://github.com/grzegorz914/homebridge-melcloud-control/issues/200)
- cleanup

## [3.8.5] - (24.05.2025)

### Changes

- fix [#199](https://github.com/grzegorz914/homebridge-melcloud-control/issues/199)
- cleanup

## [3.8.3] - (20.05.2025)

### Changes

- fix [#198](https://github.com/grzegorz914/homebridge-melcloud-control/issues/198)
- cleanup

## [3.8.1] - (10.05.2025)

### Changes

- fix temperature sensors
- cleanup

## [3.8.0] - (05.05.2025)

### Changes

- add possibility to hide individual zone accessory in Home app for ATW device, solved[#194](https://github.com/grzegorz914/homebridge-melcloud-control/issues/194)
- publish sensors independent from hiden zones for ATW devices
- stability and performance improvements
- bump dependencies
- config schema updated
- redme updated
- cleanup

## [3.7.5] - (25.03.2025)

### Changes

- fix[#192](https://github.com/grzegorz914/homebridge-melcloud-control/issues/192), thanks @helloabunai

## [3.7.3] - (15.03.2025)

### Changes

- updated Homebridge UI interface

## [3.7.1] - (14.03.2025)

### Changes

- removed possibility to disable indyvidual accessory due to duplicated function with displayMode

## [3.7.0] - (13.03.2025)

### Changes

- added possibility to disable indyvidual accessory
- bump dependencies
- config schema updated
- redme updated
- cleanup

## [3.6.9] - (28.02.2025)

### Changes

- fix[#191](https://github.com/grzegorz914/homebridge-melcloud-control/issues/191)
- cleanup

## [3.6.7] - (26.02.2025)

### Changes

- bump dependencies
- cleanup
- redme update

## [3.6.6] - (25.02.2025)

### Changes

- fix [#190](https://github.com/grzegorz914/homebridge-melcloud-control/issues/190)

## [3.6.4] - (09.02.2025)

### Changes

- fix plugin crash if config dosnt contain devices

## [3.6.3] - (07.02.2025)

### Changes

- stability and improvements

## [3.6.2] - (04.03.2025)

### Changes

- fix [#188](https://github.com/grzegorz914/homebridge-melcloud-control/issues/188)

## [3.6.1] - (29.01.2025)

### Changes

- refactor cnnect and reconnect code
- refactor external integrations MQTT and RESTFul
- update logging
- cleanup

## [3.6.0] - (29.01.2025)

### Changes

- added possibility to disable/enable log success, info, warn, error
- refactor cnnect code
- bump dependencies
- config schema updated
- redme updated
- cleanup

## [3.5.0] - (06.12.2024)

### Changes

- added possibility to set device refresh state indyvidually for every device
- bump deependemcies
- config.schema updated
- redme updated
- cleanup

## [3.4.4] - (05.12.2024)

### Changes

- fix [#184](https://github.com/grzegorz914/homebridge-melcloud-control/issues/184)
- bump deependemcies

## [3.4.3] - (02.12.2024)

### Changes

- fix [#182](https://github.com/grzegorz914/homebridge-melcloud-control/issues/182)
- cleanup

## [3.4.0] - (30.11.2024)

### Changes

- move from commonJS to esm module, fixing [#180](https://github.com/grzegorz914/homebridge-melcloud-control/issues/180)
- moved constants.json to constants.js
- cleanup

## [3.3.20] - (25.09.2024)

### Changes

- fix ATA characteristics warning after plugin restart if device in DRY or FAN mode
- cleanup  

## [3.3.19] - (25.09.2024)

### Changes

- fix apply presets for ATA
- cleanup  

## [3.3.18] - (25.09.2024)

### Changes

- fix get/set temperature during operation mode change for ATA
- fix [#168](https://github.com/grzegorz914/homebridge-melcloud-control/issues/168)
- cleanup

## [3.3.17] - (24.09.2024)

### Changes

- fix operation mode for ATA - Thermostat if device go to OFF
- move some error to warn
- cleanup

## [3.3.16] - (23.09.2024)

### Changes

- fix report wrong target mode if device is OFF and the plugin or bridge reboots
- fix [#167](https://github.com/grzegorz914/homebridge-melcloud-control/issues/167)
- cleanup  

## [3.3.15] - (21.09.2024)

### Changes

- fix report wrong target temperature in Heat/Cool mode for ATA and ERV
- cleanup

## [3.3.14] - (21.09.2024)

### Changes

- code improvements
- cleanup

## [3.3.13] - (20.09.2024)

### Changes

- fix [#166](https://github.com/grzegorz914/homebridge-melcloud-control/issues/166)
- readme update with explanation of AUTO mode in Heather/Cooler and Thermostat mode
- cleanup

## [3.3.5] - (15.09.2024)

### Changes

- fix[#162](https://github.com/grzegorz914/homebridge-melcloud-control/issues/162)
- cleanup

## [3.3.3] - (13.09.2024)

### Changes

- fix[#159](https://github.com/grzegorz914/homebridge-melcloud-control/issues/159)
- fix [#158](https://github.com/grzegorz914/homebridge-melcloud-control/issues/158)
- cleanup

## [3.3.2] - (13.09.2024)

### Changes

- corrct setProps for heating/cooling threshold
- update ERV code to support heating/cooling threshold in auto mode
- cleanup

## [3.3.1] - (13.09.2024)

### Changes

- fix update default Heating/Cooling characteristic temp
- fix display current state of operation mode:
  - in AUTO mode, tile in Home app display current state as HEATING - orange/COOLING - blue, based on current device mode
  - in HEAT mode, the tile in Home app display current state as HEATING - orange
  - in COOL mode, the tile in Home app display current state as COOLING - blue
  - in DRY mode, the tile in Home app display current state as IDLE - black
  - in FAN mode, the tile in Home app display current state as IDLE - black
  - in IDLE mode, the tile display current state as IDLE - black
  - in INACTIVE mode, the tile display current state as INACTIVE - transparent
- readme update  
- cleanup

## [3.3.0] - (12.09.2024)

### Changes

- added full support for AUTO mode with dead band, low and high temperature
- fix some log info message
- bump dependencies
- cleanup

## [3.2.0] - (11.09.2024)

### Changes

- added possibility to set previous value for buttons [#154](https://github.com/grzegorz914/homebridge-melcloud-control/issues/154)
- move some message to warning
- presets previous settings apply improvement
- cleanup

## [3.1.11] - (09.09.2024)

### Changes

- cleanup

## [3.1.9] - (05.08.2024)

### Changes

- prevent load device if display mode set to 0 or unknown [#150](https://github.com/grzegorz914/homebridge-melcloud-control/issues/150)
- cleanup

## [3.1.8] - (03.08.2024)

### Changes

- fix [#149](https://github.com/grzegorz914/homebridge-melcloud-control/issues/149)
- cleanup

## [3.1.4] - (02.08.2024)

### Changes

- fix [#145](https://github.com/grzegorz914/homebridge-melcloud-control/issues/145)
- cleanup

## [3.1.2] - (31.08.2024)

### Changes

- fix presets configured array

## [3.1.0] - (31.08.2024)

### Changes

- improvements in plugin config UI
- added presets config indyvidually
- config schema update
- bump dependencies
- cleanup  

## [3.0.7] - (30.08.2024)

### Changes

- improvements in plugin config UI
- config schema update
- cleanup

## [3.0.0] - (29.08.2024)

### Changes

- added homebridge UI server
- whole new concept get all devices from melcloud usin config UI X
- added device config indyvidually
- config schema updated
- cleanup

## [2.4.0] - (28.08.2024)

### Changes

- required upcomming homebridge 2.x.x required
- bump dependencies
- config schema updated

## [2.3.3] - (28.08.2024)

### Changes

- cleanup and refactor accessory code
- bump dependencies

## [2.3.0] - (25.08.2024)

### Changes

- removed from config.json `ataDisableAutoMode`, `ataDisableHeatMode`, `ataAutoHeatMode`
- added to config.json `ataHeatDryFanMode`, `ataCoolDryFanMode`, `ataAutoDryFanMode`
- added individual operating mode assingn for `Heat/Cool/Auto`, [#132](https://github.com/grzegorz914/homebridge-melcloud-control/issues/132)
- unfortunatelly disabled operating mode cannot be hiden in HomeKit app due to HomeKit app limitations
- cleanup
- config schema updated

## [2.2.0] - (18.08.2024)

### Changes

- fix MQTT and RESTFul start
- add control over RESTFul POST JSON Object
- bump dependencies

## [2.1.1] - (18.08.2024)

### Changes

- fix correct catch error
- log improvements

## [2.1.0] - (16.08.2024)

### Changes

- added possibility to set device state refresh inteval
- rebuilt connect to melcloud code
- performance and stability improvements
- fix some found issues
- config schema updated
- cleanup

## [2.0.0] - (14.08.2024)

### Changes

- RestFul and MQTT refactor
- bump dependencies
- cleanup

## [1.1.4] - (14.08.2024)

### Changes

- hide passwords, tokens, serial numbers, by typing and display in Config UI
- remove return duplicate promises from whole code

## [1.1.3] - (06.08.2024)

### Changes

- fix [#131](https://github.com/grzegorz914/homebridge-melcloud-control/issues/131)
- bump dependencies

## [1.1.0] - (23.07.2024)

### Changes

- allow enable/disable every extra temperature sensor indyvidually [#126](https://github.com/grzegorz914/homebridge-melcloud-control/issues/126)
- cleanup
- config.schema updated

## [1.0.7] - (06.07.2024)

### Changes

- refactor buttons code
- cleanup
- config.schema updated

## [1.0.1] - (22.06.2024)

### Changes

- check duplicate account name if run only one Homebridge instance
- cleanup  

## [1.0.0] - (21.06.2024)

### Changes

- added [#120](https://github.com/grzegorz914/homebridge-melcloud-control/issues/120) possibility run same device many times in other account or in other homebridge instance
- added [#109](https://github.com/grzegorz914/homebridge-melcloud-control/issues/109), possibility filter out specific device and not exposed to the Homebridge/homekit by deviceId
- cleanup

## [0.21.0] - (25.03.2024)

### Changes

- added [#109](https://github.com/grzegorz914/homebridge-melcloud-control/issues/109), possibility filter out specific device and not exposed to the Homebridge/homekit by deviceId
- cleanup

## [0.20.1] - (10.03.2024)

### Changes

- prevent set out of range temperature for Heat Pump
- prevent set out of range temperature for Energy Recovery Ventilation
- cleanup

## [0.20.0] - (10.03.2024)

### Changes

- dynamically update temp unit
- prevent set out of range temperature for Air Conditioner
- cleanup

## [0.19.0] - (02.03.2024)

### Changes

- added support to control devices over MQTT protocol
- cleanup

## [0.18.0] - (02.03.2024)

### Changes

- added temperature sensors for heat pump, flow, return, zone 1, zone 2, water tank
- fix [#91](https://github.com/grzegorz914/homebridge-melcloud-control/issues/91), thanks @alesf
- fix [#92](https://github.com/grzegorz914/homebridge-melcloud-control/issues/92), thanks @alesf
- fix [#96](https://github.com/grzegorz914/homebridge-melcloud-control/issues/96)
- fix some grammar mistakes in config schema, readme and in source code, thanks @alesf
- config.schema updated
- cleanup

## [0.17.0] - (01.03.2024)

### Changes

- added outdoor/room temperature sensors for Air Conditioner if supported
- added outdoor/room/supply temperature sensors for Losnay if supported
- added outdoor/room/zone1/zone2/water tank temperature sensors for Heta pump if supported
- config.schema updated
- cleanup

## [0.16.0] - (10.02.2024)

### Changes

- removed possibility to set indyvidual refresh time for ATA, ATW, ERV state
- full code refactor for ATA, ATW, ERV
- fixed accesorry publish if units are not configured in MELCloud
- remove sensitive information from debug
- drastically reduce call trace
- config.schema updated
- cleanup

## [0.15.0] - (05.02.2024)

### Changes

- added possibility to set indyvidual refresh time for Account Settings and ATA, ATW, ERV state, [#68](https://github.com/grzegorz914/homebridge-melcloud-control/issues/68)
- config.schema updated
- cleanup

## [0.14.1] - (06.01.2024)

### Changes

- added possibility to enable/disable the accessory name as a prefix for button/sensor name
- config.schema updated

## [0.14.0] - (06.01.2024)

### Changes

- added mode SPLIT to Vane V [#62](https://github.com/grzegorz914/homebridge-melcloud-control/issues/62)
- fix Vane V mode assignment for buttons/sensors
- performance and stability improvements
- config.schema updated

## [0.13.0] - (30.07.2023)

### Changes

- added RESTFul server
- code refactor and cleanup
- config.schema updated

## [0.12.0] - (21.07.2023)

### Changes

- added extra temperature sensor for Heater/Cooler control mode to use with automations
- config.schema updeted
- cleanup

## [0.11.0] - (25.03.2023)

### Changes

- full support of ERV Lossnay, fix [#37](https://github.com/grzegorz914/homebridge-melcloud-control/issues/37)
- added core maintenance indicator for ERV LOSSNAY
- added CO2 sensor for ERV LOSSNAY
- added PM2.5 sensor for ERV LOSSNAY
- config.schema updated
- cleanup

## [0.10.0] - (15.03.2023)

### Changes

- added filter maintenance indicator for ERV LOSSNAY
- config.schema updated
- cleanup

## [0.9.0] - (14.03.2023)

### Changes

- changed properties in config.json from `ataHeatMode` to `ataAutoHeatMode`
- updated selectable options for `ataAutoHeatMode` to `DRY/FAN`, `FAN/DRY`
- fix [#19](https://github.com/grzegorz914/homebridge-melcloud-control/issues/19)
- fix [#23](https://github.com/grzegorz914/homebridge-melcloud-control/issues/23)
- config.schema updated
- cleanup

## [0.8.0] - (13.03.2023)

### Changes

- added possibility selec mode DRY/FAN for Heat if Heat not supported by device
- config.schema updated
- other small fixes

## [0.7.1] - (13.03.2023)

### Changes

- cleanup

## [0.7.0] - (12.03.2023)

### Changes

- added for Air Conditioner DRY operating mode if HEAT not supported or FAN if DRY not supported too
- cleanup

## [0.6.0] - (08.03.2023)

### Changes

- added full support for Heat Pump control, thanks @Reliktdragons for testing
- fixed MQTT client
- performance and stability improvements
- config.schema updated
- cleanup

## [0.5.0] - (02.02.2023)

### Changes

- added None/Contact/Motion/Occupancy Sensor for displayType in the buttons/sensors section
- code refactor and fixes
- stability and performance improvements
- reduce HB load usage
- bump dependencies

## [0.4.5] - (02.01.2023)

### Changes

- code refactor
- small fixes in fan speeds

## [0.4.4] - (31.12.2022)

### Changes

- bump dependencies

## [0.4.3] - (06.12.2022)

### Changes Homebridge >= 1.6

- fix characteristic was supplied illegal value: number 0 exceeded minimum of 10
- bump dependencies

## [0.4.2] - (15.10.2022)

### Changes

- code cleanup
- fixed display wrong current state for Heat Pump in log
- fixed display presets as accessory button
- bump dependencies
- added new functions for buttons control:
  - Air Conditioner:
    - hide DRY mode control
    - hide VANE H/V conttrols
  - Energy Recovery Ventilation:
    - hide ROOM temperature
    - hide SUPPLY temperature
    - hide OUTDOOR temperature  

## [0.4.1] - (21.09.2022)

### Changes

- removed mode AUTO for Energy Recovery Ventilation if device not support it
- removed mode AUTO for Air Conditioner if device not support it
- fix [#19](https://github.com/grzegorz914/homebridge-melcloud-control/issues/19)
- fix characteristic warning for Zone 2 of Heat Pump
- update config.schema

## [0.4.0] - (21.09.2022)

### Changes

- added possibility individually configure (control mode, presets and buttons) for devices of same type
- update config.schema json

## [0.3.2] - (20.09.2022)

### Changes

- fixed many bugs in Heat Pump, thanks user @choooli for patience and tests
- fixed some bugs in Enrgy Recovery Ventilation (Test phase)
- code cleanup and refactor
- bump dependencies

## [0.3.1] - (29.08.2022)

### Changes

- code cleanup
- mqtt topics standarization

## [0.3.0] - (27.08.2022)

### Changes

- code cleanup and rebuild
- stability improvements
- added account reconect process if for some reason login fail
- added devices list and state recheck if for some reason fail
- revert to get serial mumber from wifi adapter not the device itself
- added expose device presets as a buttons in home app
- added support for Heat Pump (Test phase)
- added support for Enrgy Recovery Ventilation (Test phase)

## [0.2.16] - (24.07.2022)

### Changes

- fix node.js warning
- bump minimum version of hombridge to v1.4

## [0.2.15] - (24.07.2022)

### Changes

- code cleanup
- code rebuild

## [0.2.14] - (23.07.2022)

### Changes

- update accessory display name and type

## [0.2.12] - (23.07.2022)

### Changes

- code rebuild and cleanup
- reduced MELCloud backroground refresh data to 30sec
- refresch MELCloud data after user value change

## [0.2.11] - (22.07.2022)

### Changes

- fixed [#7](https://github.com/grzegorz914/homebridge-melcloud-control/issues/7)
- fixed [#8](https://github.com/grzegorz914/homebridge-melcloud-control/issues/8)
- fixed [#9](https://github.com/grzegorz914/homebridge-melcloud-control/issues/9)
- fixed [#10](https://github.com/grzegorz914/homebridge-melcloud-control/issues/10)
- fixed display undefined outdoor unit in log

## [0.2.10] - (05.07.2022)

### Changes

- added auto detection of device support standby mode
- some logs cosmetics changes
- config schema updated

## [0.2.9] - (04.07.2022)

### Changes

- fix [#6](https://github.com/grzegorz914/homebridge-melcloud-control/issues/6)
- added auto detection of device support automatic fan speed mode and detect numbers of fan speeds

## [0.2.8] - (03.07.2022)

### Changes

- fix Rotation Speed warning

## [0.2.7] - (03.07.2022)

### Changes

- fix sometimes device switch off if set new temp

## [0.2.6] - (03.07.2022)

### Changes

- fix [#4](https://github.com/grzegorz914/homebridge-melcloud-control/issues/4)
- fix [#5](https://github.com/grzegorz914/homebridge-melcloud-control/issues/5)

## [0.2.5] - (02.07.2022)

### Changes

- fix setProp step for celsius

## [0.2.4] - (02.07.2022)

### Changes

- fix heating cooling threshold warning

## [0.2.3] - (27.06.2022)

### Changes

- removed vane H and V tilt angle characteristics from accessory, the data is not available on MELCloud api
- stability improvements
- code cleanup

## [0.2.2] - (27.06.2022)

### Changes

- fix select button mone abowe as 9

## [0.2.1] - (27.06.2022)

### Changes

- config schema updated
- readme updated
- code cleanup

## [0.2.0] - (27.06.2022)

## Added

- control vane H all modes with buttons
- control vane V all modes with buttons
- control fan speed all modes with buttons

### Changes

- code cleanup

## [0.1.2] - (26.06.2022)

### Changes

- rebuilded refresch device state

## [0.1.1] - (26.06.2022)

### Changes

- added lock physical controls for Heater/Cooler accessory
- fix display undefined value for fan speed mode in log
- fix display wrong swing mode in log

## [0.1.0] - (26.06.2022)

### Changes

- full code rebuild
- fix display buttons state
- performance and stability improvement
- fix [#3](https://github.com/grzegorz914/homebridge-melcloud-control/issues/3)

## [0.0.11] - (20.06.2022)

### Changes

- fix update state of buttons

## [0.0.10] - (20.06.2022)

### Changes

- fix add all operating mode for buttons

## [0.0.9] - (20.06.2022)

### Changes

- added possibility to set all modes using extra buttons fix [#2](https://github.com/grzegorz914/homebridge-melcloud-control/issues/2)

## [0.0.8] - (19.06.2022)

### Changes

- code cleanup

## [0.0.7] - (19.06.2022)

### Changes

- fix warning for DefaultHeatingSetTemperature
- code cleanup

## [0.0.6] - (19.06.2022)

### Changes

- fix set Target Temperature in Auto Mode
- prepare for Heat Pump and Energy Recovery Ventilation
- code cleanup

## [0.0.5] - (19.06.2022)

### Changes

- fix parse building structure and read devices [#1](https://github.com/grzegorz914/homebridge-melcloud-control/issues/1)
- fix set Temperature treshold
- fix set Target Temperature
- code cleanup

## [0.0.4] - (18.06.2022)

### Changes

- first working version

## [0.0.3] - (18.06.2022)

### Changes

- test release 3

## [0.0.2] - (17.06.2022)

### Changes

- test release 2

## [0.0.1] - (16.06.2022)

### Changes

- test release
