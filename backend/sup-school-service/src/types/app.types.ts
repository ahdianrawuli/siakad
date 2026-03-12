export type Nullish = null | undefined;
type Optional<T> = T | undefined;
type Nullable<T> = T | null;

export type NullishString = string | Nullish;
export type NullishNumber = number | Nullish;
export type OptionalString = Optional<string>;
export type OptionalNumber = Optional<number>;
export type NullableString = Nullable<string>;

export type CreateUserPayload = {
    email: string;
    phone_number: string; // must start with "628" and be 10–13 chars
    name: string; // max 50 chars
    entity: 'SISWA' | 'ORANG_TUA' | 'GURU' | 'STAFF';
    entity_id: string;
    role_id?: number | null;
    school_id: string;
}