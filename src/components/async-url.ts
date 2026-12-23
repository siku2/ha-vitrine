import { until } from "lit/directives/until.js";

// A picture's URL that may still have to be signed. Undefined without a picture.
export type AsyncUrl = string | Promise<string> | undefined;

// The URL for a template. Empty until it's known.
export const asyncUrl = (url: AsyncUrl) =>
  url instanceof Promise
    ? until(
        url.catch(() => undefined),
        undefined,
      )
    : url;
