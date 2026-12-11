# Changelog

## [Unreleased]

## [2026.12.3] - 2026-12-11

### Added

- name entities like HA's own cards (#41)

### Other

- keep loaded data when switching back to a period (#43)
- load the wind history from statistics (#44)

## [2026.12.2] - 2026-12-09

### Added

- get statistics in the sensor's unit (#37)
- add a trend line to the spotlight card (#38)
- add barometer card (#39)

### Fixed

- round history times to whole milliseconds (#34)

### Other

- drop stories that only change one control (#36)

## [2026.12.1] - 2026-12-09

### Added

- Spotlight card. It shows one sensor with its graph and a row of related readings, colored by thresholds. (#6)
- Wind card. It shows a wind rose of the recent wind with the current speed, direction and gusts. The periods, like `6h` or `7d`, and the speed bands by Beaufort force are configurable. An aerial picture of your house can go under the rose. (#19, #30, #31, #32)
- Install steps for the Home Assistant Marketplace. (#5)

### Changed

- The tiles, text and ring of the power flow card are about 20% larger. The card is now square. (#7)
- The battery and grid arrows point at the ring. Screen readers announce the direction, like "Charging" or "Importing". (#14)
- The texts in the card picker and the editor follow the language of your profile. (#8)

### Fixed

- The power flow card formats values like Home Assistant. The autarky value now follows your number format. (#13)
- Config errors are translated. (#10)

## [2026.12.0] - 2026-12-06

### Added

- Power flow card. It shows the power flow between producers, grid, battery and consumers. (#2)
- The power flow card takes any sensor you leave unset from the energy dashboard. (#3)
- A visual editor and a card picker preview with real data for the power flow card. (#3)
