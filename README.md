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

The code in `src/` has layers.
Each layer imports only from the layers above it in this list:

1. `i18n/`: translated strings.
2. `design/`: tokens, colors and display rules, without Home Assistant.
3. `ha/`: types, data access and formatting for Home Assistant.
4. `components/`: elements that several cards share.
5. `cards/`: one folder for each card. Cards don't import from each other.

Stories (`*.stories.ts`) and their mock data (`fixtures.ts`) sit next to the code they show.
Other code for development only, like the fake Home Assistant, is in `src/testing/`.
The cards never import any of it.

`npm run lint` checks these rules.

<!-- ha-marketplace:exclude-end -->

<!-- ephemeris:begin license -->

## License

This project is licensed under MIT license (MIT). See [LICENSE](./LICENSE) or <https://opensource.org/licenses/MIT>.

<!-- ephemeris:end license -->
