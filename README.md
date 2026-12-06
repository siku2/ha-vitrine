# Vitrine

<!-- ephemeris:begin description -->

Custom dashboard cards for Home Assistant.

<!-- ephemeris:end description -->

## Install

1. In HACS, open the menu and choose **Custom repositories**.
2. Add `https://github.com/siku2/ha-vitrine` with the type **Dashboard**.
3. Install **Vitrine** and reload the browser.

HACS adds the dashboard resource for you.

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

<!-- ephemeris:begin license -->

## License

This project is licensed under MIT license (MIT). See [LICENSE](./LICENSE) or <https://opensource.org/licenses/MIT>.

<!-- ephemeris:end license -->
