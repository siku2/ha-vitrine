import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/web-components-vite";
import { html, nothing } from "lit";
import "roboto-fontface/css/roboto/roboto-fontface.css";
import "~/testing/ha-frontend/theme.css";
import "~/testing/storybook/ha-stubs";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: "Home Assistant theme",
      toolbar: { title: "Theme", icon: "mirror", items: ["light", "dark"], dynamicTitle: true },
    },
    width: {
      description: "Card width, like a column in the sections view",
      toolbar: { title: "Width", icon: "ruler", items: ["340", "420", "500"], dynamicTitle: true },
    },
    language: {
      description: "Home Assistant language",
      toolbar: { title: "Language", icon: "globe", items: ["en", "de"], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: "light", width: "500", language: "en" },
  parameters: {
    layout: "fullscreen",
    // Otherwise Storybook also renders stories outside of the page, which takes their cards away.
    docs: { source: { type: "code" } },
  },
  decorators: [
    (story, { globals, parameters }) => {
      // HA sets the page language from the user's profile. The cards read their strings from it.
      document.documentElement.lang = String(globals.language ?? "en");
      // Stories with `fullWidth` apply the width global themselves.
      const width = parameters.fullWidth ? nothing : `width: min(${globals.width}px, 100%)`;
      return html`
        <div class="theme ${globals.theme}">
          <div style=${width}>${story()}</div>
        </div>
      `;
    },
  ],
});
