# Changelog

## [Unreleased]

## [2026.12.7] - 2026-12-31

### Added

- The compass card can show any number of direction layers, like a camera and the moon. Give each one an `id` to use its values in the header and footer. With `icon_entity`, a marker shows the current icon of another entity. That way, the moon marker can show the moon phase. (#67)
- Compass markers that would overlap are stacked towards the center. (#69)
- The spotlight card can show the lowest and highest value with `min_max: true`. It covers the same hours as the graph. (#73)

### Fixed

- At night, the compass card shows a muted sun instead of a moon, which looked like the position of the moon. (#68)
- The compass card no longer leaves gaps in narrow masonry columns. (#71)
- The power flow card no longer shows "Configuration error" when it is used without a wrapper card. (#72)

## [2026.12.6] - 2026-12-24

### Added

- crop the camera picture in the card and the dialog (#55)
- add a card for several cameras with a shared timeline (#59)

### Fixed

- keep the visual editor open while a value is invalid (#56)
- problems in the card editors found with Home Assistant's own editor (#63)
- use the full width of a narrow camera wall (#64)

### Other

- show the camera stories with a fake UniFi Protect server (#58)
- use Home Assistant's own live player in Storybook (#60)
- use Home Assistant's own camera dialog and theme in Storybook (#61)
- use Home Assistant's own card editor in Storybook (#62)
- update Ephemeris (#65)

## [2026.12.5] - 2026-12-23

### Added

- let cards show their own view in Home Assistant's dialog (#53)
- add a camera card with UniFi Protect history (#52)

## [2026.12.4] - 2026-12-19

### Added

- keep the wind marker visible next to the sun (#50)

## [2026.12.3] - 2026-12-13

### Added

- Compass card. It replaces the wind card. It draws layers on one compass, like the wind rose, the path of the sun or any entity with a bearing. You choose what the header and footer show. Layers and values can be edited in the visual editor. At night, the sun turns into a moon. (#45, #48)
- In the power flow card, each battery counts by its capacity sensor from the energy settings. (#47)

### Changed

- Breaking: the wind card is removed. Use `custom:vitrine-compass-card` with a `wind` layer that has your `direction`, `speed` and `gust` sensors. `title` is now `name`. (#48)
- Breaking: unknown options are an error instead of being ignored. (#46)
- Breaking: threshold steps use `from` instead of `value`, and the levels are `good`, `fair` and `poor`. The theme variables are `--vitrine-level-good-color`, `--vitrine-level-fair-color` and `--vitrine-level-poor-color`. (#47)
- Breaking: the spotlight graph is one option, `graph: glow`, `bands`, `vertical` or `none`. `hours_to_show` and `reference` move to the top level. (#47)
- Breaking: in the power flow card, `threshold` is now `min_power`, `battery_soc` is now `battery_level`, and `labels` is removed. (#47)
- All cards use Home Assistant's text sizes, so they follow your font size setting. Buttons share one hover and focus style. (#47)
- Cards without a name use Home Assistant's entity names, like the tile and gauge cards. (#41)
- A power sensor without a unit, or with an unknown unit, shows "-" instead of being read as watts. (#46)
- The wind history loads much faster. For 24 h on a real instance it went from 4 s to 0.07 s. The rose is slightly narrower, because short direction swings average out. (#44)
- Switching back to a period shows its data right away. (#43)

### Fixed

- The barometer labels no longer touch the ticks. (#47)

## [2026.12.2] - 2026-12-09

### Added

- Barometer card. It shows the air pressure on a gauge, with the pressure 3 h ago as a dashed hand and the trend below. It replaces `ha-tbaro-card`. (#39)
- The spotlight card can show how much the sensor changed over a period, like `trend: 3h`. For air pressure over 3 h, it also shows the tendency that weather services use. (#38)

### Fixed

- Graphs no longer mix old and new values after you change a sensor's display unit. (#37)
- The wind card shows its history again. Times with microseconds from Home Assistant broke it. (#34)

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
