import { css } from "lit";

// Hides text but keeps it for screen readers.
export const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

export const visuallyHiddenStyles = css`
  .visually-hidden {
    ${visuallyHidden}
  }
`;
