// Bundles the camera player of a Home Assistant release: npm run update-ha-player [version]
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type Plugin, build } from "esbuild";

const OUT = join(import.meta.dirname, "player.js");
const VERSION = /home-assistant\/frontend (\S+)/;

// Keeps the npm packages as imports. HA leaves out some of their file extensions.
const packages: Plugin = {
  name: "packages",
  setup(b) {
    // Storybook has its own ones.
    b.onLoad({ filter: /\/ha-(svg-icon|icon-button|button)\.ts$/ }, () => ({ contents: "" }));
    b.onResolve({ filter: /^[a-z@]/ }, ({ path, kind }) => {
      if (kind === "entry-point" || path.startsWith("@home-assistant/components/"))
        return undefined;
      const inPackage = path.split("/").length > (path.startsWith("@") ? 2 : 1);
      const file = inPackage && !/\.m?js$/.test(path) ? `${path}.js` : path;
      return { path: file, external: true };
    });
  },
};

const version = process.argv[2] ?? VERSION.exec(readFileSync(OUT, "utf8"))?.[1];
if (!version) throw new Error("Name the release, like 20261125.7");

const dir = mkdtempSync(join(tmpdir(), "ha-player-"));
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
    entryPoints: [join(source, "src/components/ha-camera-stream.ts")],
    bundle: true,
    minify: true,
    write: false,
    format: "esm",
    target: "es2022",
    legalComments: "none",
    plugins: [packages],
    alias: {
      "@home-assistant/components": join(source, "packages/components/src/components"),
    },
    define: { __DEV__: "false", __DEMO__: "false", __HASS_URL__: '""' },
    tsconfigRaw: {
      compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false },
    },
  });
  const header = `// Generated from home-assistant/frontend ${version} (Apache-2.0) by update.ts.\n`;
  writeFileSync(OUT, header + outputFiles[0]!.text);
} finally {
  rmSync(dir, { recursive: true });
}
