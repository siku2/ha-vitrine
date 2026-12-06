# Vitrine

<!-- ephemeris:begin description -->

Custom dashboard cards for Home Assistant.

<!-- ephemeris:end description -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/siku2/ha-vitrine/main/docs/images/power-flow-dark.png">
  <img alt="The power flow card with solar arrays, battery, grid and devices" src="https://raw.githubusercontent.com/siku2/ha-vitrine/main/docs/images/power-flow-light.png" width="480">
</picture>

<!-- ha-marketplace:exclude-start -->

## Install

1. In Home Assistant, go to **Settings** > **Marketplace** and select **Add from link**.
2. Enter `siku2/ha-vitrine` and select **Add**. If you're asked for the type, select **Dashboard**.
3. Install **Vitrine** and reload the browser.

The Marketplace adds the dashboard resource for you.
Adding a repository by link requires a GitHub connection in the Marketplace.

## Development

Enter the dev shell with `direnv allow` or `nix develop`, then:

```sh
npm ci
npm run build
```

The bundle is written to `dist/ha-vitrine.js`.

`npm run storybook` starts Storybook at <http://localhost:6006>.
It shows every card and component with simulated Home Assistant data.
The toolbar switches the theme, the card width and the language.

<!-- ha-marketplace:exclude-end -->

<!-- ephemeris:begin license -->

## License

This project is licensed under MIT license (MIT). See [LICENSE](./LICENSE) or <https://opensource.org/licenses/MIT>.

<!-- ephemeris:end license -->
