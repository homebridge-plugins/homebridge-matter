# Change Log

All notable changes to `@homebridge-plugins/homebridge-matter` will be documented in this file.

## v1.9.0 (Pending Release)

### Changed

- docs: use the new certified by homebridge badge in the readme
- chore(deps): update the antfu eslint config to v11
- chore(github): let Dependabot check for updates once a month, with small updates together
- fix(smoke-alarm): add the battery power source that matter requires
- feat(ui): use the shared settings page of the homebridge plugins
- chore: remove ts-node, which nothing uses
- ci: use the same release workflow as the other plugins
- fix(ui): give the settings page the same look as in the other plugins
- chore(github): use the default code scanning of github, without a workflow file
- chore(lint): turn off three old rules for vue files
- chore(deps): dependency updates

## v1.8.2 (2026-12-27)

### Changed

- chore(deps): dependency updates
- docs(ui): correct the homebridge version on the support tab, and link two more guides

## v1.8.1 (2026-11-14)

### Changed

- fix(robot-vacuum): use the right room types, and report the battery as active
- fix(contact-sensor): report the battery as active
- fix(air-quality): send the particulate readings in µg/m³
- fix(light-sensor): use matter's lux scale, which adds 1, and send 0 below 1 lux
- fix(colour-light): convert xy colour with matter's 65536 scale
- fix(venetian-blind): declare an interior venetian blind, not a sheer shade
- docs(air-quality): note the pm, temperature and humidity readings need homebridge 2.5.1
- ci: publish releases with node.js v26, the current lts
- chore(deps): dependency updates

## v1.8.0 (2026-11-01)

### Changed

- fix(air-quality): only accept the levels a plain matter cluster allows (#7)
- ci: update github actions to their latest versions (#11)
- chore(deps): dependency updates
- fix(air-quality): accept every air quality level, which needs homebridge 2.5.0 (#7)
- feat(fan): offer auto mode, which homebridge 2.5.0 turns on for a sequence with auto
- feat(robot-vacuum): add an option to change the clean mode while cleaning
- feat: add room air conditioner, water heater and energy device examples
- docs: bring CLAUDE.md and the readme up to date with the new examples

## v1.7.1 (2026-10-18)

### Changed

- chore(deps): dependency updates

## v1.7.0 (2026-08-16)

### Changed

- feat: allow the thermostat's auto, heat and cool modes to be removed in the config
- feat: allow the smoke and co alarms to be removed in the config
- chore: require homebridge 2.4.0, which carries the device type requirements api
- chore(deps): dependency updates

## v1.6.0 (2026-08-09)

### Changed

- chore(deps): dependency updates
- chore(github): allow the codeql scan to be started manually
- feat: use `api.matter.status` for matter protocol errors
- chore: declare the `supports-matter` keyword
- docs: state the correct homebridge version for api.matter.status
- chore(github): stop concurrent release runs racing for the same version
- feat: demonstrate a battery on the contact sensor example
- chore(github): use the shared homebridge action to deprecate past pre-releases
- style(ui): standardise the custom ui layout and sync the support tab with the readme
- chore: keep test files out of the published package
- chore: add a test setup with tests for the shared helper functions
- chore(github): run the build and tests in ci, on node 22, 24 and 26
- fix(examples): correct the thermostat's setpoint deadband, which was impossible for its declared limits to satisfy
- chore: use the same lint setup across every plugin
- chore: add a changelog:sync script to populate the pending section from the commits
- chore(deps): refresh the lock file for the eslint config bump
- chore: count a repeated commit subject once when syncing the changelog
- chore(github): check the changelog against the commits in ci
- docs: add node 26 to the supported node versions
- chore: exclude test files and the test config from the published package
- docs: correct the battery note, since every battery now carries the rechargeable feature
- fix: report a failed accessory registration instead of letting it take the bridge down
- fix: stop the outlet and vacuum timers when homebridge shuts down
- fix: keep track of the return-to-dock timers, so a repeated go home cannot run two sequences
- fix: stop a failed deferred state change in the vacuum from ending the process
- fix: only print a device section heading when the section has devices in it
- fix: require homebridge v2.3.0, which the plugin already needs for api.matter.status

## v1.5.2 (2026-07-20)

### Changed

- fix: load the plugin on installs where the homebridge package sits outside the plugin folder (#5)

## v1.5.1 (2026-07-19)

### Changed

- chore(branding): move the plugin header into the standard branding folder

## v1.5.0 (2026-07-18)

### Changed

- chore: remove retired colour light device
- fix: correct robot vacuum battery demo values
- feat: drop device type workarounds for homebridge 2.1.2
- chore(github): update the setup-node action to v7
- chore: bump homebridge to v2.2.0 and update version references
- feat: demonstrate electrical power and energy measurement on the outlet

## v1.4.1 (2026-07-12)

### Changed

- chore: update actions/checkout to v7
- chore: remove stray exit 1 from deprecation workflow
- chore: dependency updates
- chore: remove claude github workflows

## v1.4.0 (2026-05-05)

### Added

- feat: add `GenericSwitch` example accessory

## v1.3.0 (2026-05-05)

### Changed

- chore: dependency updates
- chore: remove claude github workflows
- docs: add `CLAUDE.md` to repo
- fix: update code for homebridge v2

## v1.2.0 (2026-04-05)

### Changed

- fix: allow combined accessories
- dependency updates

## v1.1.0 (2026-04-02)

### Changed

- remove custom colour light device

## v1.0.1 (2026-03-31)

### Changed

- add required `colorControl` physical bounds

## v1.0.0 (2026-03-31)

### Changes

- dependency updates
- align accessory UUIDs between platform configMap and constructors
- improve `RoboticVacuumAccessory` typing and runtime compatibility
- add required `DoorLock` cluster defaults

## v0.9.4 (2026-03-29)

### Changes

- dependency updates

## v0.9.3 (2026-03-14)

### Changes

- fix accessory removal if removed from the config
- updated dependencies + apply new lint rules

## v0.9.2 (2026-03-05)

### Changes

- updates from homebridge `v2.0.0-beta.77`

## v0.9.1 (2026-02-23)

### Changes

- updates from homebridge `v2.0.0-beta.75`

## v0.9.0 (2026-02-23)

### Changes

- updates from homebridge `v2.0.0-beta.73`
- dependency + engine updates

## v0.8.4 (2026-02-22)

### Changes

- dependency updates

## v0.8.3 (2026-01-22)

### Changes

- dependency updates

## v0.8.2 (2025-12-21)

### Changes

- improve logging when removing accessory
- dependency updates

## v0.8.1 (2025-12-05)

### Changes

- dependency updates

## v0.8.0 (2025-11-20)

### Changes

- update versions of actions in workflows
- fix serial number for air quality sensor
- fix occupancy sensor for thermostat
- update code re homebridge updates to matter

## v0.7.2 (2025-11-17)

### Changes

- replace verified badge (use `shields.io`)
- updates to release workflows to use oidc

## v0.7.1 (2025-11-15)

### Changes

- updates states for robot vacuum example

## v0.7.0 (2025-11-09)

### Changes

- improvements to fan implementation
- improvements to thermostat implementation

## v0.6.0 (2025-11-07)

### Changes

- add example for air quality sensor
- update device examples to use `async/await` syntax

## v0.5.0 (2025-11-02)

### Changes

- added examples of correct error handling

## v0.4.1 (2025-10-28)

### Changes

- example for vacuum battery status

## v0.4.0 (2025-10-28)

### Changes

- updates for matter api changes

## v0.3.2 (2025-10-26)

### Changes

- use ready events for external accessories

## v0.3.1 (2025-10-26)

### Changes

- move api doc to github repo wiki
- support links alignment with github wiki

## v0.3.0 (2025-10-26)

### Changes

- added structure for + first custom examples

## v0.2.1 (2025-10-25)

### Changes

- do not include api doc in `npm` package
- improve range of settings for vacuum
- general code improvements and cleanup

## v0.2.0 (2025-10-25)

### Changes

- refactor codebase for class-based devices
- add logging for all `MatterRequest` events
- fix commands for lock devices
- update plugin to support `@matter/main@0.16.x`
- improvements to various device implementations

## v0.1.6 (2025-10-24)

### Changes

- improve matter types across the plugin

## v0.1.5 (2025-10-23)

### Changes

- remove dimmable-outlet device from the plugin
- add outlet and switch definitions to api doc

## v0.1.4 (2025-10-23)

### Changes

- consolidate device code comments in docs
- fix switch device implementation example

## v0.1.3 (2025-10-22)

### Changes

- add realistic state changes to vacuum example
- recover from homebridge matter api changes

## v0.1.2 (2025-10-21)

### Changes

- general improvements to repo and examples

## v0.1.1 (2025-10-21)

### Changes

- show cached accessories in the plugin ui
- general improvements to repo and examples
- try to improve robotic vacuum examples

## v0.1.0 (2025-10-20)

### Changes

- added plugin header image
- update plugin repo meta files
- added custom plugin ui
- plugin code refactoring + more devices
- add plugin workflows, including release workflows
- Add Claude Code GitHub Workflow (#1)

## v0.0.6 (2025-10-18)

### Changes

- allow configuration of examples to expose

## v0.0.5 (2025-10-18)

### Changes

- testing more device types as examples

## v0.0.4 (2025-10-18)

### Changes

- follow homebridge api updates, examples for switches/sensors
- general repo updates, license, package updates, etc

## v0.0.3 (2025-10-17)

### Changes

- added more examples for lights, examples provided:
  - light on/off
  - light + brightness
  - light + brightness + color
  - light + brightness + color temperature
  - light + brightness + color temperature + color

## v0.0.2 (2025-10-15)

### Changes

- added simple examples for getting/updating device state

## v0.0.1 (2025-10-03)

- Initial release
