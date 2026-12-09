# Changelog

## [Unreleased]

## [2026.12.1] - 2026-12-09

### Added

- enlarge the power flow card content (#7)
- translate card picker texts and use HA's config form (#8)
- point power flow arrows at the ring and label them for screen readers (#14)
- add spotlight card (#6)
- show each card's config editor in Storybook (#20)
- add a set schema and accept numbers as text in oneOf (#32)
- add wind units, Beaufort forces and compass points (#30)
- add periods of any length and a period picker (#31)
- add wind card (#19)

### Fixed

- format power flow values like HA (#13)
- translate power flow config errors (#10)

### Other

- prepare repository for the Home Assistant Marketplace (#5)
- assume the latest HA frontend (#9)
- import from the source root instead of parent folders (#11)
- define power flow line styles in one table (#12)
- describe the power flow arrow position plainly (#15)
- derive config types from a validation schema (#16)
- release with calendar versions (#17)
- forbid Date and format times like the HA profile (#22)
- format quantities with scales (#21)
- lint the import direction between layers (#23)
- move development code into src (#24)
- format with nixfmt and oxfmt (#25)
- share one fake hass between the stories (#26)
- run unit tests with Vitest (#27)
- add HA theme colors and the image selector to Storybook (#33)
- share history loading between cards (#29)
- fetch raw history (#28)

## [2026.12.0] - 2026-12-06

### Added

- add power flow card (#2)
- add energy dashboard defaults and UI editor to power flow card (#3)

### Other

- add repository scaffolding
- manage repository settings with Ephemeris (#1)
