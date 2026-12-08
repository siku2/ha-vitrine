# Vitrine

<!-- ephemeris:begin description -->

Custom dashboard cards for Home Assistant.

<!-- ephemeris:end description -->

<!-- ha-marketplace:exclude-start -->

## Install

1. In Home Assistant, go to **Settings** > **Marketplace** and select **Add from link**.
2. Enter `siku2/ha-vitrine` and select **Add**. If you're asked for the type, select **Dashboard**.
3. Install **Vitrine** and reload the browser.

The Marketplace adds the dashboard resource for you.
Adding a repository by link requires a GitHub connection in the Marketplace.

<!-- ha-marketplace:exclude-end -->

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

`npm test` runs the unit tests.

<!-- ephemeris:begin license -->

## License

This project is licensed under MIT license (MIT). See [LICENSE](./LICENSE) or <https://opensource.org/licenses/MIT>.

<!-- ephemeris:end license -->
