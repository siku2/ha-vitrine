import { css } from "lit";

// A native button that looks like part of the card, with HA's hover tint and an inset focus ring.
// `--vitrine-hover-color` sets the tint, like a tile's own color.
export const interactiveStyles = css`
  .interactive {
    font: inherit;
    color: inherit;
    text-align: inherit;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    border-radius: var(--vitrine-radius);
    cursor: pointer;
    outline: none;
    transition: background-color var(--vitrine-fade);
  }
  .interactive:hover {
    background: color-mix(
      in srgb,
      var(--vitrine-hover-color, var(--vitrine-text)) calc(var(--vitrine-hover-opacity) * 100%),
      transparent
    );
  }
  .interactive:focus-visible {
    box-shadow: inset 0 0 0 2px var(--vitrine-focus);
  }
`;
