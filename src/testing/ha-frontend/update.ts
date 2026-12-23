// Bundles the parts of a Home Assistant release that the cards use: npm run update-ha-frontend [version]
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type Plugin, build } from "esbuild";

const ENTRIES = [
  "components/ha-button",
  "components/ha-camera-stream",
  "components/ha-dropdown",
  "components/ha-dropdown-item",
  "components/ha-form/ha-form",
  "components/ha-icon-button",
  "components/ha-sortable",
  "components/ha-svg-icon",
  "dialogs/form/dialog-form",
  "dialogs/more-info/controls/more-info-camera",
  "dialogs/more-info/ha-more-info-dialog",
  "panels/lovelace/editor/card-editor/hui-card-element-editor",
];

// HA loads most parts when they're needed. These are the ones that the cards need.
const LOADED = [
  /\/ha-selector-(attribute|boolean|device|entity|icon|media|number|object|select|text|ui-color)$/,
  /\/ha-form-expandable$/,
  /\/hui-form-editor$/,
  /\/resources\/(sortable|virtualizer)$/,
  /\/iconList\.json$/,
  /^@lit-labs\/virtualizer/,
];

// Replaced files: parts that the cards don't need, and what doesn't fit in Storybook.
const REPLACED: [file: RegExp, contents: string][] = [
  [/\/ha-more-info-(history|logbook|history-and-logbook|settings|related|details|add-to)\.ts$/, ""],
  [/\/(state-card-content|hui-section|hui-.*-card-feature|more-info-default|ha-badge)\.ts$/, ""],
  [/\/hui-(card-layout-editor|card-visibility-editor)\.ts$/, ""],
  // The code editor and the media browser are large.
  [/\/(ha-code-editor|dialog-media-player-browse|show-media-browser-dialog)\.ts$/, ""],
  // Storybook has its own.
  [/\/components\/ha-(card|icon|state-icon)\.ts$/, ""],
  // The real one imports all of HA's cards.
  [
    /\/create-card-element\.ts$/,
    `export const getCardElementClass = (type) => customElements.get(type.replace("custom:", ""));`,
  ],
  [/\/show-dialog-box\.ts$/, ""],
  [/\/more-info\/favorites\.ts$/, "export const getFavoritesDialogHandler = () => undefined;"],
  // HA looks for its window by name. Stories are in a frame.
  [/\/get_main_window\.ts$/, "export const mainWindow = window;"],
  [/\/custom-card-helpers\.ts$/, "export const importMoreInfoControl = () => undefined;"],
];

const ICON_LIST = `
  import * as icons from "@mdi/js";
  const kebab = (name) => name.replace(/([A-Z]|\\d+)/g, "-$1").toLowerCase();
  export default Object.keys(icons).map((name) => ({ name: kebab(name.slice(3)).slice(1), keywords: [] }));
`;

const OUT = join(import.meta.dirname, "frontend.js");
const THEME = join(import.meta.dirname, "theme.css");
const STRINGS = join(import.meta.dirname, "strings.json");
const VERSION = /home-assistant\/frontend (\S+)/;

const parts: Plugin = {
  name: "parts",
  setup(b) {
    for (const [filter, contents] of REPLACED) b.onLoad({ filter }, () => ({ contents }));
    // Made by HA's own build.
    b.onResolve({ filter: /\/build\/translations\/.*\.json$/ }, ({ path }) => ({
      path,
      namespace: "built",
    }));
    b.onLoad({ filter: /.*/, namespace: "built" }, () => ({ contents: "{}", loader: "json" }));
    b.onResolve({ filter: /\/iconList\.json$/ }, ({ path }) => ({ path, namespace: "icons" }));
    b.onLoad({ filter: /.*/, namespace: "icons" }, () => ({ contents: ICON_LIST }));
    b.onResolve({ filter: /.*/ }, ({ kind, path }) =>
      kind === "dynamic-import" && !LOADED.some((part) => part.test(path))
        ? { path: "later", namespace: "later" }
        : undefined,
    );
    b.onLoad({ filter: /.*/, namespace: "later" }, () => ({ contents: "" }));
    // Keeps the npm packages as imports. HA leaves out some of their file extensions.
    b.onResolve({ filter: /^[a-z@]/ }, ({ path }) => {
      if (path.startsWith("@home-assistant/components/")) return undefined;
      const inPackage = path.split("/").length > (path.startsWith("@") ? 2 : 1);
      const file =
        inPackage && !/\.(m?js|esm)$/.test(path) ? `${path}.js` : path.replace(/\.esm$/, ".esm.js");
      return { path: file, external: true };
    });
  },
};

interface Theme {
  themeStyles: string;
  dark: Record<string, string>;
}

// Home Assistant puts the dark values on the page itself. Here, each story has its own theme.
const themeOf = async (source: string, dir: string): Promise<string> => {
  const file = join(dir, "theme.mjs");
  await build({
    stdin: {
      contents: `
        import { darkSemanticVariables } from "./src/resources/theme/semantic.globals";
        import { darkColorVariables } from "./src/resources/theme/color";
        import { derivedStyles, themeStyles } from "./src/resources/theme/theme";
        const dark = { ...derivedStyles, ...darkSemanticVariables, ...darkColorVariables };
        export { dark, themeStyles };
      `,
      resolveDir: source,
    },
    bundle: true,
    outfile: file,
    format: "esm",
    // The rest of Lit needs a browser.
    alias: { lit: "@lit/reactive-element/css-tag.js" },
    nodePaths: [join(import.meta.dirname, "../../../node_modules")],
    plugins: [
      {
        name: "fonts",
        setup: (b) =>
          b.onLoad({ filter: /\/resources\/roboto\.ts$/ }, () => ({
            contents: `export const fontStyles = "";`,
          })),
      },
    ],
  });
  const { themeStyles, dark } = (await import(file)) as Theme;
  const values = Object.entries(dark).map(([name, value]) => `  --${name}: ${value};`);
  return `${themeStyles}\n.dark {\n  color-scheme: dark;\n${values.join("\n")}\n}\n`;
};

type Strings = { [key: string]: string | Strings };

// The strings that the code names. Some names end in a variable, so those take the whole group.
const stringsOf = (code: string, all: Strings): Record<string, string> => {
  const flat = new Map<string, string>();
  const add = (group: Strings, path: string): void => {
    for (const [key, value] of Object.entries(group)) {
      if (typeof value === "string") flat.set(path + key, value);
      else add(value, `${path}${key}.`);
    }
  };
  add(all, "");
  const names = [...new Set(code.match(/\bui\.[\w.-]+/g) ?? [])];
  const used = [...flat].filter(([key]) =>
    names.some((n) => n === key || (n.endsWith(".") && n === key.replace(/[^.]+$/, ""))),
  );
  // Some only name another one, like "[%key:ui::common::close%]".
  const resolve = (text: string): string =>
    text.replaceAll(/\[%key:([\w:-]+)%\]/g, (_, key: string) =>
      resolve(flat.get(key.replaceAll("::", ".")) ?? key),
    );
  used.sort(([a], [b]) => (a < b ? -1 : 1));
  return Object.fromEntries(used.map(([key, text]) => [key, resolve(text)]));
};

const version = process.argv[2] ?? VERSION.exec(readFileSync(OUT, "utf8"))?.[1];
if (!version) throw new Error("Name the release, like 20261125.7");

const dir = mkdtempSync(join(tmpdir(), "ha-frontend-"));
try {
  const url = `https://github.com/home-assistant/frontend/archive/refs/tags/${version}.tar.gz`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered with ${response.status}`);
  const archive = join(dir, "source.tar.gz");
  writeFileSync(archive, Buffer.from(await response.arrayBuffer()));
  const source = join(dir, "source");
  mkdirSync(source);
  execFileSync("tar", ["-xzf", archive, "-C", source, "--strip-components=1"]);
  const { outputFiles } = await build({
    stdin: {
      contents: ENTRIES.map((e) => `import "./src/${e}";`).join("\n"),
      resolveDir: source,
    },
    bundle: true,
    minify: true,
    write: false,
    format: "esm",
    target: "es2022",
    legalComments: "none",
    // The cards don't call the functions that are missing.
    logOverride: { "import-is-undefined": "silent" },
    plugins: [parts],
    alias: {
      "@home-assistant/components": join(source, "packages/components/src/components"),
    },
    define: { __DEV__: "false", __DEMO__: "false", __HASS_URL__: '""' },
    tsconfigRaw: {
      compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false },
    },
  });
  const code = outputFiles[0]!.text;
  const english = readFileSync(join(source, "src/translations/en.json"), "utf8");
  const notice = `Generated from home-assistant/frontend ${version} (Apache-2.0) by update.ts.`;
  writeFileSync(OUT, `// ${notice}\n${code}`);
  writeFileSync(THEME, `/* ${notice} */\n${await themeOf(source, dir)}`);
  const strings = stringsOf(code, JSON.parse(english) as Strings);
  writeFileSync(STRINGS, `${JSON.stringify(strings, null, 2)}\n`);
} finally {
  rmSync(dir, { recursive: true });
}
