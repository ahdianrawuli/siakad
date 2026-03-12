export type Nullish = null | undefined;
type Optional<T> = T | undefined;
type Nullable<T> = T | null;

export type NullishString = string | Nullish;
export type NullishNumber = number | Nullish;
export type OptionalString = Optional<string>;
export type OptionalNumber = Optional<number>;
export type NullableString = Nullable<string>;