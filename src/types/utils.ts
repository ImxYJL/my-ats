export interface Option {
  value: string;
  label: string;
}

export const createOptionRecord = <T extends readonly Option[]>(
  options: T
): Record<T[number]["value"], T[number]["label"]> => {
  return Object.fromEntries(
    options.map(({ value, label }) => [value, label])
  ) as Record<T[number]["value"], T[number]["label"]>;
};

export type ValueOf<T extends readonly { value: unknown }[]> =
  T[number]["value"];
export type OptionOf<T extends readonly { value: unknown }[]> = T[number];
