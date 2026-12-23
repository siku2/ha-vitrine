import { css } from "lit";

// A message over the picture, below the player's buttons.
export const messageStyles = css`
  .message {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: end center;
    padding-bottom: 20%;
    color: #fff;
    background: rgb(0 0 0 / 60%);
  }
`;
