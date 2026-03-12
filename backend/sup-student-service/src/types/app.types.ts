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
    phone_number: string | null; // must start with 628 and be 10–13 chars
    name: string; // max 50 chars
    entity: 'SISWA' | 'ORANG_TUA' | 'GURU' | 'STAFF';
    entity_id: string;
    role_id?: number | null;
    school_id: string;
}

export type LoggedInUserdata = {
    user_id: string;
    username: string;
    email: string;
    phone: string;
    name: string;
    profile_picture: string;
    school_id: string;
    entity: string;
    entity_id: string;
    role_id: number;
    permission: string[] | [];
}