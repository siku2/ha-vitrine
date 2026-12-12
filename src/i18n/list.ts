// List formatting in the language of the translation that uses it.
export interface Lists {
  // Joins items with the word for "or", like "a, b, or c" in English.
  or: (items: readonly string[]) => string;
}

export const lists = (language: string): Lists => ({
  or: (items) => new Intl.ListFormat(language, { type: "disjunction" }).format(items),
});
