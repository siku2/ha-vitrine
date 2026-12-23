import { type TemplateResult, css, html } from "lit";
import type { CssColor } from "~/design/color";

// How a camera looks in the timeline, menus and lists.
export interface Mark {
  color: CssColor;
  icon?: string;
}

// The icon in its color, or a dot without one.
export const mark = ({ color, icon }: Mark, slot = ""): TemplateResult =>
  icon
    ? html`<ha-icon class="mark" slot=${slot} style="color: ${color}" .icon=${icon}></ha-icon>`
    : html`<i class="mark dot" slot=${slot} style="background: ${color}"></i>`;

export const markStyles = css`
  .mark {
    flex: none;
    --mdc-icon-size: 16px;
  }
  .dot {
    width: 10px;
    height: 10px;
    margin: 0 3px;
    border-radius: 50%;
  }
`;
