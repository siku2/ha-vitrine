import { css } from "lit";

// A message over the picture, below the player's buttons.
export const messageStyles = css`
  .message {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: var(--message-place, end center);
    padding: 0 8px var(--message-bottom, 20%);
    text-align: center;
    color: #fff;
    background: rgb(0 0 0 / 60%);
  }
`;
