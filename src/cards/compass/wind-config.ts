import { PICTURE, WIND_LAYER } from "./config";
import { cardConfig } from "~/ha/schema";

const parse = cardConfig({ ...PICTURE, ...WIND_LAYER });

export type WindConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): WindConfig => parse(config);
