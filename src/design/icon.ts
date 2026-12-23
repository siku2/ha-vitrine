import type * as Mdi from "@mdi/js";

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

// "WeatherSunny" to "-weather-sunny" and "Rewind10" to "-rewind-10".
type Kebab<S extends string, Last extends string = ""> = S extends `${infer C}${infer Rest}`
  ? C extends Digit
    ? `${Last extends Digit ? "" : "-"}${C}${Kebab<Rest, C>}`
    : `${C extends Lowercase<C> ? "" : "-"}${Lowercase<C>}${Kebab<Rest, C>}`
  : "";

type Name<K> = K extends `mdi${infer S}` ? (Kebab<S> extends `-${infer N}` ? N : never) : never;

// The icons that HA comes with. Icons from a card's config can be any string.
export type Icon = `mdi:${Name<keyof typeof Mdi>}`;
