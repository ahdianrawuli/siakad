
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model payment_types
 * 
 */
export type payment_types = $Result.DefaultSelection<Prisma.$payment_typesPayload>
/**
 * Model spp_fees
 * 
 */
export type spp_fees = $Result.DefaultSelection<Prisma.$spp_feesPayload>
/**
 * Model spp_bills
 * 
 */
export type spp_bills = $Result.DefaultSelection<Prisma.$spp_billsPayload>
/**
 * Model invoices
 * 
 */
export type invoices = $Result.DefaultSelection<Prisma.$invoicesPayload>
/**
 * Model payment_proof
 * 
 */
export type payment_proof = $Result.DefaultSelection<Prisma.$payment_proofPayload>
/**
 * Model payment_histories
 * 
 */
export type payment_histories = $Result.DefaultSelection<Prisma.$payment_historiesPayload>
/**
 * Model virtual_account
 * 
 */
export type virtual_account = $Result.DefaultSelection<Prisma.$virtual_accountPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const InvoiceStatus: {
  WAITING_PAYMENT: 'WAITING_PAYMENT',
  WAITING_VALIDATION: 'WAITING_VALIDATION',
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  PAIR_PAYMENT: 'PAIR_PAYMENT',
  PAID: 'PAID',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED'
};

export type InvoiceStatus = (typeof InvoiceStatus)[keyof typeof InvoiceStatus]


export const PaymentMethod: {
  CASH: 'CASH',
  BANK_TRANSFER: 'BANK_TRANSFER'
};

export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod]


export const PaymentTypeEnum: {
  PPDB: 'PPDB',
  SPP: 'SPP',
  SERAGAM: 'SERAGAM',
  BMS: 'BMS',
  LAIN_LAIN: 'LAIN_LAIN'
};

export type PaymentTypeEnum = (typeof PaymentTypeEnum)[keyof typeof PaymentTypeEnum]


export const SppFeeStatus: {
  DRAFT: 'DRAFT',
  APPROVED: 'APPROVED',
  CLOSED: 'CLOSED'
};

export type SppFeeStatus = (typeof SppFeeStatus)[keyof typeof SppFeeStatus]


export const SppBillStatus: {
  NOT_PAID: 'NOT_PAID',
  WAITING_VALIDATION: 'WAITING_VALIDATION',
  OVERDUE: 'OVERDUE',
  PAID: 'PAID'
};

export type SppBillStatus = (typeof SppBillStatus)[keyof typeof SppBillStatus]

}

export type InvoiceStatus = $Enums.InvoiceStatus

export const InvoiceStatus: typeof $Enums.InvoiceStatus

export type PaymentMethod = $Enums.PaymentMethod

export const PaymentMethod: typeof $Enums.PaymentMethod

export type PaymentTypeEnum = $Enums.PaymentTypeEnum

export const PaymentTypeEnum: typeof $Enums.PaymentTypeEnum

export type SppFeeStatus = $Enums.SppFeeStatus

export const SppFeeStatus: typeof $Enums.SppFeeStatus

export type SppBillStatus = $Enums.SppBillStatus

export const SppBillStatus: typeof $Enums.SppBillStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Payment_types
 * const payment_types = await prisma.payment_types.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Payment_types
   * const payment_types = await prisma.payment_types.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.payment_types`: Exposes CRUD operations for the **payment_types** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payment_types
    * const payment_types = await prisma.payment_types.findMany()
    * ```
    */
  get payment_types(): Prisma.payment_typesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.spp_fees`: Exposes CRUD operations for the **spp_fees** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Spp_fees
    * const spp_fees = await prisma.spp_fees.findMany()
    * ```
    */
  get spp_fees(): Prisma.spp_feesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.spp_bills`: Exposes CRUD operations for the **spp_bills** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Spp_bills
    * const spp_bills = await prisma.spp_bills.findMany()
    * ```
    */
  get spp_bills(): Prisma.spp_billsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.invoices`: Exposes CRUD operations for the **invoices** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Invoices
    * const invoices = await prisma.invoices.findMany()
    * ```
    */
  get invoices(): Prisma.invoicesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.payment_proof`: Exposes CRUD operations for the **payment_proof** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payment_proofs
    * const payment_proofs = await prisma.payment_proof.findMany()
    * ```
    */
  get payment_proof(): Prisma.payment_proofDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.payment_histories`: Exposes CRUD operations for the **payment_histories** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payment_histories
    * const payment_histories = await prisma.payment_histories.findMany()
    * ```
    */
  get payment_histories(): Prisma.payment_historiesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.virtual_account`: Exposes CRUD operations for the **virtual_account** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Virtual_accounts
    * const virtual_accounts = await prisma.virtual_account.findMany()
    * ```
    */
  get virtual_account(): Prisma.virtual_accountDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    payment_types: 'payment_types',
    spp_fees: 'spp_fees',
    spp_bills: 'spp_bills',
    invoices: 'invoices',
    payment_proof: 'payment_proof',
    payment_histories: 'payment_histories',
    virtual_account: 'virtual_account'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "payment_types" | "spp_fees" | "spp_bills" | "invoices" | "payment_proof" | "payment_histories" | "virtual_account"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      payment_types: {
        payload: Prisma.$payment_typesPayload<ExtArgs>
        fields: Prisma.payment_typesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.payment_typesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.payment_typesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>
          }
          findFirst: {
            args: Prisma.payment_typesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.payment_typesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>
          }
          findMany: {
            args: Prisma.payment_typesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>[]
          }
          create: {
            args: Prisma.payment_typesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>
          }
          createMany: {
            args: Prisma.payment_typesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.payment_typesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>[]
          }
          delete: {
            args: Prisma.payment_typesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>
          }
          update: {
            args: Prisma.payment_typesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>
          }
          deleteMany: {
            args: Prisma.payment_typesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.payment_typesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.payment_typesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>[]
          }
          upsert: {
            args: Prisma.payment_typesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_typesPayload>
          }
          aggregate: {
            args: Prisma.Payment_typesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment_types>
          }
          groupBy: {
            args: Prisma.payment_typesGroupByArgs<ExtArgs>
            result: $Utils.Optional<Payment_typesGroupByOutputType>[]
          }
          count: {
            args: Prisma.payment_typesCountArgs<ExtArgs>
            result: $Utils.Optional<Payment_typesCountAggregateOutputType> | number
          }
        }
      }
      spp_fees: {
        payload: Prisma.$spp_feesPayload<ExtArgs>
        fields: Prisma.spp_feesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.spp_feesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.spp_feesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>
          }
          findFirst: {
            args: Prisma.spp_feesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.spp_feesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>
          }
          findMany: {
            args: Prisma.spp_feesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>[]
          }
          create: {
            args: Prisma.spp_feesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>
          }
          createMany: {
            args: Prisma.spp_feesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.spp_feesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>[]
          }
          delete: {
            args: Prisma.spp_feesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>
          }
          update: {
            args: Prisma.spp_feesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>
          }
          deleteMany: {
            args: Prisma.spp_feesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.spp_feesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.spp_feesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>[]
          }
          upsert: {
            args: Prisma.spp_feesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_feesPayload>
          }
          aggregate: {
            args: Prisma.Spp_feesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSpp_fees>
          }
          groupBy: {
            args: Prisma.spp_feesGroupByArgs<ExtArgs>
            result: $Utils.Optional<Spp_feesGroupByOutputType>[]
          }
          count: {
            args: Prisma.spp_feesCountArgs<ExtArgs>
            result: $Utils.Optional<Spp_feesCountAggregateOutputType> | number
          }
        }
      }
      spp_bills: {
        payload: Prisma.$spp_billsPayload<ExtArgs>
        fields: Prisma.spp_billsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.spp_billsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.spp_billsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>
          }
          findFirst: {
            args: Prisma.spp_billsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.spp_billsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>
          }
          findMany: {
            args: Prisma.spp_billsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>[]
          }
          create: {
            args: Prisma.spp_billsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>
          }
          createMany: {
            args: Prisma.spp_billsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.spp_billsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>[]
          }
          delete: {
            args: Prisma.spp_billsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>
          }
          update: {
            args: Prisma.spp_billsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>
          }
          deleteMany: {
            args: Prisma.spp_billsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.spp_billsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.spp_billsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>[]
          }
          upsert: {
            args: Prisma.spp_billsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$spp_billsPayload>
          }
          aggregate: {
            args: Prisma.Spp_billsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSpp_bills>
          }
          groupBy: {
            args: Prisma.spp_billsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Spp_billsGroupByOutputType>[]
          }
          count: {
            args: Prisma.spp_billsCountArgs<ExtArgs>
            result: $Utils.Optional<Spp_billsCountAggregateOutputType> | number
          }
        }
      }
      invoices: {
        payload: Prisma.$invoicesPayload<ExtArgs>
        fields: Prisma.invoicesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.invoicesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.invoicesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>
          }
          findFirst: {
            args: Prisma.invoicesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.invoicesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>
          }
          findMany: {
            args: Prisma.invoicesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>[]
          }
          create: {
            args: Prisma.invoicesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>
          }
          createMany: {
            args: Prisma.invoicesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.invoicesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>[]
          }
          delete: {
            args: Prisma.invoicesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>
          }
          update: {
            args: Prisma.invoicesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>
          }
          deleteMany: {
            args: Prisma.invoicesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.invoicesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.invoicesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>[]
          }
          upsert: {
            args: Prisma.invoicesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$invoicesPayload>
          }
          aggregate: {
            args: Prisma.InvoicesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInvoices>
          }
          groupBy: {
            args: Prisma.invoicesGroupByArgs<ExtArgs>
            result: $Utils.Optional<InvoicesGroupByOutputType>[]
          }
          count: {
            args: Prisma.invoicesCountArgs<ExtArgs>
            result: $Utils.Optional<InvoicesCountAggregateOutputType> | number
          }
        }
      }
      payment_proof: {
        payload: Prisma.$payment_proofPayload<ExtArgs>
        fields: Prisma.payment_proofFieldRefs
        operations: {
          findUnique: {
            args: Prisma.payment_proofFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.payment_proofFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>
          }
          findFirst: {
            args: Prisma.payment_proofFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.payment_proofFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>
          }
          findMany: {
            args: Prisma.payment_proofFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>[]
          }
          create: {
            args: Prisma.payment_proofCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>
          }
          createMany: {
            args: Prisma.payment_proofCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.payment_proofCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>[]
          }
          delete: {
            args: Prisma.payment_proofDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>
          }
          update: {
            args: Prisma.payment_proofUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>
          }
          deleteMany: {
            args: Prisma.payment_proofDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.payment_proofUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.payment_proofUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>[]
          }
          upsert: {
            args: Prisma.payment_proofUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_proofPayload>
          }
          aggregate: {
            args: Prisma.Payment_proofAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment_proof>
          }
          groupBy: {
            args: Prisma.payment_proofGroupByArgs<ExtArgs>
            result: $Utils.Optional<Payment_proofGroupByOutputType>[]
          }
          count: {
            args: Prisma.payment_proofCountArgs<ExtArgs>
            result: $Utils.Optional<Payment_proofCountAggregateOutputType> | number
          }
        }
      }
      payment_histories: {
        payload: Prisma.$payment_historiesPayload<ExtArgs>
        fields: Prisma.payment_historiesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.payment_historiesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.payment_historiesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>
          }
          findFirst: {
            args: Prisma.payment_historiesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.payment_historiesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>
          }
          findMany: {
            args: Prisma.payment_historiesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>[]
          }
          create: {
            args: Prisma.payment_historiesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>
          }
          createMany: {
            args: Prisma.payment_historiesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.payment_historiesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>[]
          }
          delete: {
            args: Prisma.payment_historiesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>
          }
          update: {
            args: Prisma.payment_historiesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>
          }
          deleteMany: {
            args: Prisma.payment_historiesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.payment_historiesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.payment_historiesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>[]
          }
          upsert: {
            args: Prisma.payment_historiesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$payment_historiesPayload>
          }
          aggregate: {
            args: Prisma.Payment_historiesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment_histories>
          }
          groupBy: {
            args: Prisma.payment_historiesGroupByArgs<ExtArgs>
            result: $Utils.Optional<Payment_historiesGroupByOutputType>[]
          }
          count: {
            args: Prisma.payment_historiesCountArgs<ExtArgs>
            result: $Utils.Optional<Payment_historiesCountAggregateOutputType> | number
          }
        }
      }
      virtual_account: {
        payload: Prisma.$virtual_accountPayload<ExtArgs>
        fields: Prisma.virtual_accountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.virtual_accountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.virtual_accountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>
          }
          findFirst: {
            args: Prisma.virtual_accountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.virtual_accountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>
          }
          findMany: {
            args: Prisma.virtual_accountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>[]
          }
          create: {
            args: Prisma.virtual_accountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>
          }
          createMany: {
            args: Prisma.virtual_accountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.virtual_accountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>[]
          }
          delete: {
            args: Prisma.virtual_accountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>
          }
          update: {
            args: Prisma.virtual_accountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>
          }
          deleteMany: {
            args: Prisma.virtual_accountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.virtual_accountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.virtual_accountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>[]
          }
          upsert: {
            args: Prisma.virtual_accountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$virtual_accountPayload>
          }
          aggregate: {
            args: Prisma.Virtual_accountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVirtual_account>
          }
          groupBy: {
            args: Prisma.virtual_accountGroupByArgs<ExtArgs>
            result: $Utils.Optional<Virtual_accountGroupByOutputType>[]
          }
          count: {
            args: Prisma.virtual_accountCountArgs<ExtArgs>
            result: $Utils.Optional<Virtual_accountCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    payment_types?: payment_typesOmit
    spp_fees?: spp_feesOmit
    spp_bills?: spp_billsOmit
    invoices?: invoicesOmit
    payment_proof?: payment_proofOmit
    payment_histories?: payment_historiesOmit
    virtual_account?: virtual_accountOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type Payment_typesCountOutputType
   */

  export type Payment_typesCountOutputType = {
    invoices: number
  }

  export type Payment_typesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoices?: boolean | Payment_typesCountOutputTypeCountInvoicesArgs
  }

  // Custom InputTypes
  /**
   * Payment_typesCountOutputType without action
   */
  export type Payment_typesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment_typesCountOutputType
     */
    select?: Payment_typesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Payment_typesCountOutputType without action
   */
  export type Payment_typesCountOutputTypeCountInvoicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: invoicesWhereInput
  }


  /**
   * Count Type Spp_feesCountOutputType
   */

  export type Spp_feesCountOutputType = {
    spp_bills: number
  }

  export type Spp_feesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    spp_bills?: boolean | Spp_feesCountOutputTypeCountSpp_billsArgs
  }

  // Custom InputTypes
  /**
   * Spp_feesCountOutputType without action
   */
  export type Spp_feesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Spp_feesCountOutputType
     */
    select?: Spp_feesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Spp_feesCountOutputType without action
   */
  export type Spp_feesCountOutputTypeCountSpp_billsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: spp_billsWhereInput
  }


  /**
   * Count Type InvoicesCountOutputType
   */

  export type InvoicesCountOutputType = {
    payment_histories: number
    virtual_account: number
  }

  export type InvoicesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment_histories?: boolean | InvoicesCountOutputTypeCountPayment_historiesArgs
    virtual_account?: boolean | InvoicesCountOutputTypeCountVirtual_accountArgs
  }

  // Custom InputTypes
  /**
   * InvoicesCountOutputType without action
   */
  export type InvoicesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InvoicesCountOutputType
     */
    select?: InvoicesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InvoicesCountOutputType without action
   */
  export type InvoicesCountOutputTypeCountPayment_historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: payment_historiesWhereInput
  }

  /**
   * InvoicesCountOutputType without action
   */
  export type InvoicesCountOutputTypeCountVirtual_accountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: virtual_accountWhereInput
  }


  /**
   * Models
   */

  /**
   * Model payment_types
   */

  export type AggregatePayment_types = {
    _count: Payment_typesCountAggregateOutputType | null
    _min: Payment_typesMinAggregateOutputType | null
    _max: Payment_typesMaxAggregateOutputType | null
  }

  export type Payment_typesMinAggregateOutputType = {
    id: string | null
    school_id: string | null
    title: string | null
    description: string | null
    type: $Enums.PaymentTypeEnum | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
  }

  export type Payment_typesMaxAggregateOutputType = {
    id: string | null
    school_id: string | null
    title: string | null
    description: string | null
    type: $Enums.PaymentTypeEnum | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
  }

  export type Payment_typesCountAggregateOutputType = {
    id: number
    school_id: number
    title: number
    description: number
    type: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    deleted_at: number
    deleted_by: number
    _all: number
  }


  export type Payment_typesMinAggregateInputType = {
    id?: true
    school_id?: true
    title?: true
    description?: true
    type?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
  }

  export type Payment_typesMaxAggregateInputType = {
    id?: true
    school_id?: true
    title?: true
    description?: true
    type?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
  }

  export type Payment_typesCountAggregateInputType = {
    id?: true
    school_id?: true
    title?: true
    description?: true
    type?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
    _all?: true
  }

  export type Payment_typesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which payment_types to aggregate.
     */
    where?: payment_typesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_types to fetch.
     */
    orderBy?: payment_typesOrderByWithRelationInput | payment_typesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: payment_typesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_types from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_types.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned payment_types
    **/
    _count?: true | Payment_typesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Payment_typesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Payment_typesMaxAggregateInputType
  }

  export type GetPayment_typesAggregateType<T extends Payment_typesAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment_types]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment_types[P]>
      : GetScalarType<T[P], AggregatePayment_types[P]>
  }




  export type payment_typesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: payment_typesWhereInput
    orderBy?: payment_typesOrderByWithAggregationInput | payment_typesOrderByWithAggregationInput[]
    by: Payment_typesScalarFieldEnum[] | Payment_typesScalarFieldEnum
    having?: payment_typesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Payment_typesCountAggregateInputType | true
    _min?: Payment_typesMinAggregateInputType
    _max?: Payment_typesMaxAggregateInputType
  }

  export type Payment_typesGroupByOutputType = {
    id: string
    school_id: string
    title: string
    description: string
    type: $Enums.PaymentTypeEnum | null
    created_at: Date
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
    _count: Payment_typesCountAggregateOutputType | null
    _min: Payment_typesMinAggregateOutputType | null
    _max: Payment_typesMaxAggregateOutputType | null
  }

  type GetPayment_typesGroupByPayload<T extends payment_typesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Payment_typesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Payment_typesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Payment_typesGroupByOutputType[P]>
            : GetScalarType<T[P], Payment_typesGroupByOutputType[P]>
        }
      >
    >


  export type payment_typesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    school_id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
    invoices?: boolean | payment_types$invoicesArgs<ExtArgs>
    _count?: boolean | Payment_typesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment_types"]>

  export type payment_typesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    school_id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }, ExtArgs["result"]["payment_types"]>

  export type payment_typesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    school_id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }, ExtArgs["result"]["payment_types"]>

  export type payment_typesSelectScalar = {
    id?: boolean
    school_id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }

  export type payment_typesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "school_id" | "title" | "description" | "type" | "created_at" | "created_by" | "updated_at" | "updated_by" | "deleted_at" | "deleted_by", ExtArgs["result"]["payment_types"]>
  export type payment_typesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoices?: boolean | payment_types$invoicesArgs<ExtArgs>
    _count?: boolean | Payment_typesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type payment_typesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type payment_typesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $payment_typesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "payment_types"
    objects: {
      invoices: Prisma.$invoicesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      school_id: string
      title: string
      description: string
      type: $Enums.PaymentTypeEnum | null
      created_at: Date
      created_by: string | null
      updated_at: Date | null
      updated_by: string | null
      deleted_at: Date | null
      deleted_by: string | null
    }, ExtArgs["result"]["payment_types"]>
    composites: {}
  }

  type payment_typesGetPayload<S extends boolean | null | undefined | payment_typesDefaultArgs> = $Result.GetResult<Prisma.$payment_typesPayload, S>

  type payment_typesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<payment_typesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Payment_typesCountAggregateInputType | true
    }

  export interface payment_typesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['payment_types'], meta: { name: 'payment_types' } }
    /**
     * Find zero or one Payment_types that matches the filter.
     * @param {payment_typesFindUniqueArgs} args - Arguments to find a Payment_types
     * @example
     * // Get one Payment_types
     * const payment_types = await prisma.payment_types.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends payment_typesFindUniqueArgs>(args: SelectSubset<T, payment_typesFindUniqueArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Payment_types that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {payment_typesFindUniqueOrThrowArgs} args - Arguments to find a Payment_types
     * @example
     * // Get one Payment_types
     * const payment_types = await prisma.payment_types.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends payment_typesFindUniqueOrThrowArgs>(args: SelectSubset<T, payment_typesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment_types that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_typesFindFirstArgs} args - Arguments to find a Payment_types
     * @example
     * // Get one Payment_types
     * const payment_types = await prisma.payment_types.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends payment_typesFindFirstArgs>(args?: SelectSubset<T, payment_typesFindFirstArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment_types that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_typesFindFirstOrThrowArgs} args - Arguments to find a Payment_types
     * @example
     * // Get one Payment_types
     * const payment_types = await prisma.payment_types.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends payment_typesFindFirstOrThrowArgs>(args?: SelectSubset<T, payment_typesFindFirstOrThrowArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Payment_types that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_typesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payment_types
     * const payment_types = await prisma.payment_types.findMany()
     * 
     * // Get first 10 Payment_types
     * const payment_types = await prisma.payment_types.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const payment_typesWithIdOnly = await prisma.payment_types.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends payment_typesFindManyArgs>(args?: SelectSubset<T, payment_typesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Payment_types.
     * @param {payment_typesCreateArgs} args - Arguments to create a Payment_types.
     * @example
     * // Create one Payment_types
     * const Payment_types = await prisma.payment_types.create({
     *   data: {
     *     // ... data to create a Payment_types
     *   }
     * })
     * 
     */
    create<T extends payment_typesCreateArgs>(args: SelectSubset<T, payment_typesCreateArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Payment_types.
     * @param {payment_typesCreateManyArgs} args - Arguments to create many Payment_types.
     * @example
     * // Create many Payment_types
     * const payment_types = await prisma.payment_types.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends payment_typesCreateManyArgs>(args?: SelectSubset<T, payment_typesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payment_types and returns the data saved in the database.
     * @param {payment_typesCreateManyAndReturnArgs} args - Arguments to create many Payment_types.
     * @example
     * // Create many Payment_types
     * const payment_types = await prisma.payment_types.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payment_types and only return the `id`
     * const payment_typesWithIdOnly = await prisma.payment_types.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends payment_typesCreateManyAndReturnArgs>(args?: SelectSubset<T, payment_typesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Payment_types.
     * @param {payment_typesDeleteArgs} args - Arguments to delete one Payment_types.
     * @example
     * // Delete one Payment_types
     * const Payment_types = await prisma.payment_types.delete({
     *   where: {
     *     // ... filter to delete one Payment_types
     *   }
     * })
     * 
     */
    delete<T extends payment_typesDeleteArgs>(args: SelectSubset<T, payment_typesDeleteArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Payment_types.
     * @param {payment_typesUpdateArgs} args - Arguments to update one Payment_types.
     * @example
     * // Update one Payment_types
     * const payment_types = await prisma.payment_types.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends payment_typesUpdateArgs>(args: SelectSubset<T, payment_typesUpdateArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Payment_types.
     * @param {payment_typesDeleteManyArgs} args - Arguments to filter Payment_types to delete.
     * @example
     * // Delete a few Payment_types
     * const { count } = await prisma.payment_types.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends payment_typesDeleteManyArgs>(args?: SelectSubset<T, payment_typesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payment_types.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_typesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payment_types
     * const payment_types = await prisma.payment_types.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends payment_typesUpdateManyArgs>(args: SelectSubset<T, payment_typesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payment_types and returns the data updated in the database.
     * @param {payment_typesUpdateManyAndReturnArgs} args - Arguments to update many Payment_types.
     * @example
     * // Update many Payment_types
     * const payment_types = await prisma.payment_types.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Payment_types and only return the `id`
     * const payment_typesWithIdOnly = await prisma.payment_types.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends payment_typesUpdateManyAndReturnArgs>(args: SelectSubset<T, payment_typesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Payment_types.
     * @param {payment_typesUpsertArgs} args - Arguments to update or create a Payment_types.
     * @example
     * // Update or create a Payment_types
     * const payment_types = await prisma.payment_types.upsert({
     *   create: {
     *     // ... data to create a Payment_types
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment_types we want to update
     *   }
     * })
     */
    upsert<T extends payment_typesUpsertArgs>(args: SelectSubset<T, payment_typesUpsertArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Payment_types.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_typesCountArgs} args - Arguments to filter Payment_types to count.
     * @example
     * // Count the number of Payment_types
     * const count = await prisma.payment_types.count({
     *   where: {
     *     // ... the filter for the Payment_types we want to count
     *   }
     * })
    **/
    count<T extends payment_typesCountArgs>(
      args?: Subset<T, payment_typesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Payment_typesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment_types.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Payment_typesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Payment_typesAggregateArgs>(args: Subset<T, Payment_typesAggregateArgs>): Prisma.PrismaPromise<GetPayment_typesAggregateType<T>>

    /**
     * Group by Payment_types.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_typesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends payment_typesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: payment_typesGroupByArgs['orderBy'] }
        : { orderBy?: payment_typesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, payment_typesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayment_typesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the payment_types model
   */
  readonly fields: payment_typesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for payment_types.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__payment_typesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoices<T extends payment_types$invoicesArgs<ExtArgs> = {}>(args?: Subset<T, payment_types$invoicesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the payment_types model
   */
  interface payment_typesFieldRefs {
    readonly id: FieldRef<"payment_types", 'String'>
    readonly school_id: FieldRef<"payment_types", 'String'>
    readonly title: FieldRef<"payment_types", 'String'>
    readonly description: FieldRef<"payment_types", 'String'>
    readonly type: FieldRef<"payment_types", 'PaymentTypeEnum'>
    readonly created_at: FieldRef<"payment_types", 'DateTime'>
    readonly created_by: FieldRef<"payment_types", 'String'>
    readonly updated_at: FieldRef<"payment_types", 'DateTime'>
    readonly updated_by: FieldRef<"payment_types", 'String'>
    readonly deleted_at: FieldRef<"payment_types", 'DateTime'>
    readonly deleted_by: FieldRef<"payment_types", 'String'>
  }
    

  // Custom InputTypes
  /**
   * payment_types findUnique
   */
  export type payment_typesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * Filter, which payment_types to fetch.
     */
    where: payment_typesWhereUniqueInput
  }

  /**
   * payment_types findUniqueOrThrow
   */
  export type payment_typesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * Filter, which payment_types to fetch.
     */
    where: payment_typesWhereUniqueInput
  }

  /**
   * payment_types findFirst
   */
  export type payment_typesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * Filter, which payment_types to fetch.
     */
    where?: payment_typesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_types to fetch.
     */
    orderBy?: payment_typesOrderByWithRelationInput | payment_typesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for payment_types.
     */
    cursor?: payment_typesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_types from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_types.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of payment_types.
     */
    distinct?: Payment_typesScalarFieldEnum | Payment_typesScalarFieldEnum[]
  }

  /**
   * payment_types findFirstOrThrow
   */
  export type payment_typesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * Filter, which payment_types to fetch.
     */
    where?: payment_typesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_types to fetch.
     */
    orderBy?: payment_typesOrderByWithRelationInput | payment_typesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for payment_types.
     */
    cursor?: payment_typesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_types from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_types.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of payment_types.
     */
    distinct?: Payment_typesScalarFieldEnum | Payment_typesScalarFieldEnum[]
  }

  /**
   * payment_types findMany
   */
  export type payment_typesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * Filter, which payment_types to fetch.
     */
    where?: payment_typesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_types to fetch.
     */
    orderBy?: payment_typesOrderByWithRelationInput | payment_typesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing payment_types.
     */
    cursor?: payment_typesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_types from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_types.
     */
    skip?: number
    distinct?: Payment_typesScalarFieldEnum | Payment_typesScalarFieldEnum[]
  }

  /**
   * payment_types create
   */
  export type payment_typesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * The data needed to create a payment_types.
     */
    data: XOR<payment_typesCreateInput, payment_typesUncheckedCreateInput>
  }

  /**
   * payment_types createMany
   */
  export type payment_typesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many payment_types.
     */
    data: payment_typesCreateManyInput | payment_typesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * payment_types createManyAndReturn
   */
  export type payment_typesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * The data used to create many payment_types.
     */
    data: payment_typesCreateManyInput | payment_typesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * payment_types update
   */
  export type payment_typesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * The data needed to update a payment_types.
     */
    data: XOR<payment_typesUpdateInput, payment_typesUncheckedUpdateInput>
    /**
     * Choose, which payment_types to update.
     */
    where: payment_typesWhereUniqueInput
  }

  /**
   * payment_types updateMany
   */
  export type payment_typesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update payment_types.
     */
    data: XOR<payment_typesUpdateManyMutationInput, payment_typesUncheckedUpdateManyInput>
    /**
     * Filter which payment_types to update
     */
    where?: payment_typesWhereInput
    /**
     * Limit how many payment_types to update.
     */
    limit?: number
  }

  /**
   * payment_types updateManyAndReturn
   */
  export type payment_typesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * The data used to update payment_types.
     */
    data: XOR<payment_typesUpdateManyMutationInput, payment_typesUncheckedUpdateManyInput>
    /**
     * Filter which payment_types to update
     */
    where?: payment_typesWhereInput
    /**
     * Limit how many payment_types to update.
     */
    limit?: number
  }

  /**
   * payment_types upsert
   */
  export type payment_typesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * The filter to search for the payment_types to update in case it exists.
     */
    where: payment_typesWhereUniqueInput
    /**
     * In case the payment_types found by the `where` argument doesn't exist, create a new payment_types with this data.
     */
    create: XOR<payment_typesCreateInput, payment_typesUncheckedCreateInput>
    /**
     * In case the payment_types was found with the provided `where` argument, update it with this data.
     */
    update: XOR<payment_typesUpdateInput, payment_typesUncheckedUpdateInput>
  }

  /**
   * payment_types delete
   */
  export type payment_typesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    /**
     * Filter which payment_types to delete.
     */
    where: payment_typesWhereUniqueInput
  }

  /**
   * payment_types deleteMany
   */
  export type payment_typesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which payment_types to delete
     */
    where?: payment_typesWhereInput
    /**
     * Limit how many payment_types to delete.
     */
    limit?: number
  }

  /**
   * payment_types.invoices
   */
  export type payment_types$invoicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    where?: invoicesWhereInput
    orderBy?: invoicesOrderByWithRelationInput | invoicesOrderByWithRelationInput[]
    cursor?: invoicesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InvoicesScalarFieldEnum | InvoicesScalarFieldEnum[]
  }

  /**
   * payment_types without action
   */
  export type payment_typesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
  }


  /**
   * Model spp_fees
   */

  export type AggregateSpp_fees = {
    _count: Spp_feesCountAggregateOutputType | null
    _avg: Spp_feesAvgAggregateOutputType | null
    _sum: Spp_feesSumAggregateOutputType | null
    _min: Spp_feesMinAggregateOutputType | null
    _max: Spp_feesMaxAggregateOutputType | null
  }

  export type Spp_feesAvgAggregateOutputType = {
    grade: number | null
    fee: number | null
  }

  export type Spp_feesSumAggregateOutputType = {
    grade: number | null
    fee: number | null
  }

  export type Spp_feesMinAggregateOutputType = {
    id: string | null
    school_id: string | null
    academic_year: string | null
    program_study: string | null
    grade: number | null
    fee: number | null
    status: $Enums.SppFeeStatus | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
  }

  export type Spp_feesMaxAggregateOutputType = {
    id: string | null
    school_id: string | null
    academic_year: string | null
    program_study: string | null
    grade: number | null
    fee: number | null
    status: $Enums.SppFeeStatus | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
  }

  export type Spp_feesCountAggregateOutputType = {
    id: number
    school_id: number
    academic_year: number
    program_study: number
    grade: number
    fee: number
    status: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    deleted_at: number
    deleted_by: number
    _all: number
  }


  export type Spp_feesAvgAggregateInputType = {
    grade?: true
    fee?: true
  }

  export type Spp_feesSumAggregateInputType = {
    grade?: true
    fee?: true
  }

  export type Spp_feesMinAggregateInputType = {
    id?: true
    school_id?: true
    academic_year?: true
    program_study?: true
    grade?: true
    fee?: true
    status?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
  }

  export type Spp_feesMaxAggregateInputType = {
    id?: true
    school_id?: true
    academic_year?: true
    program_study?: true
    grade?: true
    fee?: true
    status?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
  }

  export type Spp_feesCountAggregateInputType = {
    id?: true
    school_id?: true
    academic_year?: true
    program_study?: true
    grade?: true
    fee?: true
    status?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
    _all?: true
  }

  export type Spp_feesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which spp_fees to aggregate.
     */
    where?: spp_feesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_fees to fetch.
     */
    orderBy?: spp_feesOrderByWithRelationInput | spp_feesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: spp_feesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_fees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned spp_fees
    **/
    _count?: true | Spp_feesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Spp_feesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Spp_feesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Spp_feesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Spp_feesMaxAggregateInputType
  }

  export type GetSpp_feesAggregateType<T extends Spp_feesAggregateArgs> = {
        [P in keyof T & keyof AggregateSpp_fees]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSpp_fees[P]>
      : GetScalarType<T[P], AggregateSpp_fees[P]>
  }




  export type spp_feesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: spp_feesWhereInput
    orderBy?: spp_feesOrderByWithAggregationInput | spp_feesOrderByWithAggregationInput[]
    by: Spp_feesScalarFieldEnum[] | Spp_feesScalarFieldEnum
    having?: spp_feesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Spp_feesCountAggregateInputType | true
    _avg?: Spp_feesAvgAggregateInputType
    _sum?: Spp_feesSumAggregateInputType
    _min?: Spp_feesMinAggregateInputType
    _max?: Spp_feesMaxAggregateInputType
  }

  export type Spp_feesGroupByOutputType = {
    id: string
    school_id: string
    academic_year: string
    program_study: string | null
    grade: number
    fee: number
    status: $Enums.SppFeeStatus
    created_at: Date
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
    _count: Spp_feesCountAggregateOutputType | null
    _avg: Spp_feesAvgAggregateOutputType | null
    _sum: Spp_feesSumAggregateOutputType | null
    _min: Spp_feesMinAggregateOutputType | null
    _max: Spp_feesMaxAggregateOutputType | null
  }

  type GetSpp_feesGroupByPayload<T extends spp_feesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Spp_feesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Spp_feesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Spp_feesGroupByOutputType[P]>
            : GetScalarType<T[P], Spp_feesGroupByOutputType[P]>
        }
      >
    >


  export type spp_feesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    school_id?: boolean
    academic_year?: boolean
    program_study?: boolean
    grade?: boolean
    fee?: boolean
    status?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
    spp_bills?: boolean | spp_fees$spp_billsArgs<ExtArgs>
    _count?: boolean | Spp_feesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["spp_fees"]>

  export type spp_feesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    school_id?: boolean
    academic_year?: boolean
    program_study?: boolean
    grade?: boolean
    fee?: boolean
    status?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }, ExtArgs["result"]["spp_fees"]>

  export type spp_feesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    school_id?: boolean
    academic_year?: boolean
    program_study?: boolean
    grade?: boolean
    fee?: boolean
    status?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }, ExtArgs["result"]["spp_fees"]>

  export type spp_feesSelectScalar = {
    id?: boolean
    school_id?: boolean
    academic_year?: boolean
    program_study?: boolean
    grade?: boolean
    fee?: boolean
    status?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }

  export type spp_feesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "school_id" | "academic_year" | "program_study" | "grade" | "fee" | "status" | "created_at" | "created_by" | "updated_at" | "updated_by" | "deleted_at" | "deleted_by", ExtArgs["result"]["spp_fees"]>
  export type spp_feesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    spp_bills?: boolean | spp_fees$spp_billsArgs<ExtArgs>
    _count?: boolean | Spp_feesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type spp_feesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type spp_feesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $spp_feesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "spp_fees"
    objects: {
      spp_bills: Prisma.$spp_billsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      school_id: string
      academic_year: string
      program_study: string | null
      grade: number
      fee: number
      status: $Enums.SppFeeStatus
      created_at: Date
      created_by: string | null
      updated_at: Date | null
      updated_by: string | null
      deleted_at: Date | null
      deleted_by: string | null
    }, ExtArgs["result"]["spp_fees"]>
    composites: {}
  }

  type spp_feesGetPayload<S extends boolean | null | undefined | spp_feesDefaultArgs> = $Result.GetResult<Prisma.$spp_feesPayload, S>

  type spp_feesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<spp_feesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Spp_feesCountAggregateInputType | true
    }

  export interface spp_feesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['spp_fees'], meta: { name: 'spp_fees' } }
    /**
     * Find zero or one Spp_fees that matches the filter.
     * @param {spp_feesFindUniqueArgs} args - Arguments to find a Spp_fees
     * @example
     * // Get one Spp_fees
     * const spp_fees = await prisma.spp_fees.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends spp_feesFindUniqueArgs>(args: SelectSubset<T, spp_feesFindUniqueArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Spp_fees that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {spp_feesFindUniqueOrThrowArgs} args - Arguments to find a Spp_fees
     * @example
     * // Get one Spp_fees
     * const spp_fees = await prisma.spp_fees.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends spp_feesFindUniqueOrThrowArgs>(args: SelectSubset<T, spp_feesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Spp_fees that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_feesFindFirstArgs} args - Arguments to find a Spp_fees
     * @example
     * // Get one Spp_fees
     * const spp_fees = await prisma.spp_fees.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends spp_feesFindFirstArgs>(args?: SelectSubset<T, spp_feesFindFirstArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Spp_fees that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_feesFindFirstOrThrowArgs} args - Arguments to find a Spp_fees
     * @example
     * // Get one Spp_fees
     * const spp_fees = await prisma.spp_fees.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends spp_feesFindFirstOrThrowArgs>(args?: SelectSubset<T, spp_feesFindFirstOrThrowArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Spp_fees that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_feesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Spp_fees
     * const spp_fees = await prisma.spp_fees.findMany()
     * 
     * // Get first 10 Spp_fees
     * const spp_fees = await prisma.spp_fees.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const spp_feesWithIdOnly = await prisma.spp_fees.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends spp_feesFindManyArgs>(args?: SelectSubset<T, spp_feesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Spp_fees.
     * @param {spp_feesCreateArgs} args - Arguments to create a Spp_fees.
     * @example
     * // Create one Spp_fees
     * const Spp_fees = await prisma.spp_fees.create({
     *   data: {
     *     // ... data to create a Spp_fees
     *   }
     * })
     * 
     */
    create<T extends spp_feesCreateArgs>(args: SelectSubset<T, spp_feesCreateArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Spp_fees.
     * @param {spp_feesCreateManyArgs} args - Arguments to create many Spp_fees.
     * @example
     * // Create many Spp_fees
     * const spp_fees = await prisma.spp_fees.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends spp_feesCreateManyArgs>(args?: SelectSubset<T, spp_feesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Spp_fees and returns the data saved in the database.
     * @param {spp_feesCreateManyAndReturnArgs} args - Arguments to create many Spp_fees.
     * @example
     * // Create many Spp_fees
     * const spp_fees = await prisma.spp_fees.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Spp_fees and only return the `id`
     * const spp_feesWithIdOnly = await prisma.spp_fees.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends spp_feesCreateManyAndReturnArgs>(args?: SelectSubset<T, spp_feesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Spp_fees.
     * @param {spp_feesDeleteArgs} args - Arguments to delete one Spp_fees.
     * @example
     * // Delete one Spp_fees
     * const Spp_fees = await prisma.spp_fees.delete({
     *   where: {
     *     // ... filter to delete one Spp_fees
     *   }
     * })
     * 
     */
    delete<T extends spp_feesDeleteArgs>(args: SelectSubset<T, spp_feesDeleteArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Spp_fees.
     * @param {spp_feesUpdateArgs} args - Arguments to update one Spp_fees.
     * @example
     * // Update one Spp_fees
     * const spp_fees = await prisma.spp_fees.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends spp_feesUpdateArgs>(args: SelectSubset<T, spp_feesUpdateArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Spp_fees.
     * @param {spp_feesDeleteManyArgs} args - Arguments to filter Spp_fees to delete.
     * @example
     * // Delete a few Spp_fees
     * const { count } = await prisma.spp_fees.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends spp_feesDeleteManyArgs>(args?: SelectSubset<T, spp_feesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Spp_fees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_feesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Spp_fees
     * const spp_fees = await prisma.spp_fees.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends spp_feesUpdateManyArgs>(args: SelectSubset<T, spp_feesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Spp_fees and returns the data updated in the database.
     * @param {spp_feesUpdateManyAndReturnArgs} args - Arguments to update many Spp_fees.
     * @example
     * // Update many Spp_fees
     * const spp_fees = await prisma.spp_fees.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Spp_fees and only return the `id`
     * const spp_feesWithIdOnly = await prisma.spp_fees.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends spp_feesUpdateManyAndReturnArgs>(args: SelectSubset<T, spp_feesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Spp_fees.
     * @param {spp_feesUpsertArgs} args - Arguments to update or create a Spp_fees.
     * @example
     * // Update or create a Spp_fees
     * const spp_fees = await prisma.spp_fees.upsert({
     *   create: {
     *     // ... data to create a Spp_fees
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Spp_fees we want to update
     *   }
     * })
     */
    upsert<T extends spp_feesUpsertArgs>(args: SelectSubset<T, spp_feesUpsertArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Spp_fees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_feesCountArgs} args - Arguments to filter Spp_fees to count.
     * @example
     * // Count the number of Spp_fees
     * const count = await prisma.spp_fees.count({
     *   where: {
     *     // ... the filter for the Spp_fees we want to count
     *   }
     * })
    **/
    count<T extends spp_feesCountArgs>(
      args?: Subset<T, spp_feesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Spp_feesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Spp_fees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Spp_feesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Spp_feesAggregateArgs>(args: Subset<T, Spp_feesAggregateArgs>): Prisma.PrismaPromise<GetSpp_feesAggregateType<T>>

    /**
     * Group by Spp_fees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_feesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends spp_feesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: spp_feesGroupByArgs['orderBy'] }
        : { orderBy?: spp_feesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, spp_feesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSpp_feesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the spp_fees model
   */
  readonly fields: spp_feesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for spp_fees.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__spp_feesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    spp_bills<T extends spp_fees$spp_billsArgs<ExtArgs> = {}>(args?: Subset<T, spp_fees$spp_billsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the spp_fees model
   */
  interface spp_feesFieldRefs {
    readonly id: FieldRef<"spp_fees", 'String'>
    readonly school_id: FieldRef<"spp_fees", 'String'>
    readonly academic_year: FieldRef<"spp_fees", 'String'>
    readonly program_study: FieldRef<"spp_fees", 'String'>
    readonly grade: FieldRef<"spp_fees", 'Int'>
    readonly fee: FieldRef<"spp_fees", 'Int'>
    readonly status: FieldRef<"spp_fees", 'SppFeeStatus'>
    readonly created_at: FieldRef<"spp_fees", 'DateTime'>
    readonly created_by: FieldRef<"spp_fees", 'String'>
    readonly updated_at: FieldRef<"spp_fees", 'DateTime'>
    readonly updated_by: FieldRef<"spp_fees", 'String'>
    readonly deleted_at: FieldRef<"spp_fees", 'DateTime'>
    readonly deleted_by: FieldRef<"spp_fees", 'String'>
  }
    

  // Custom InputTypes
  /**
   * spp_fees findUnique
   */
  export type spp_feesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * Filter, which spp_fees to fetch.
     */
    where: spp_feesWhereUniqueInput
  }

  /**
   * spp_fees findUniqueOrThrow
   */
  export type spp_feesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * Filter, which spp_fees to fetch.
     */
    where: spp_feesWhereUniqueInput
  }

  /**
   * spp_fees findFirst
   */
  export type spp_feesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * Filter, which spp_fees to fetch.
     */
    where?: spp_feesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_fees to fetch.
     */
    orderBy?: spp_feesOrderByWithRelationInput | spp_feesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for spp_fees.
     */
    cursor?: spp_feesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_fees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of spp_fees.
     */
    distinct?: Spp_feesScalarFieldEnum | Spp_feesScalarFieldEnum[]
  }

  /**
   * spp_fees findFirstOrThrow
   */
  export type spp_feesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * Filter, which spp_fees to fetch.
     */
    where?: spp_feesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_fees to fetch.
     */
    orderBy?: spp_feesOrderByWithRelationInput | spp_feesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for spp_fees.
     */
    cursor?: spp_feesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_fees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of spp_fees.
     */
    distinct?: Spp_feesScalarFieldEnum | Spp_feesScalarFieldEnum[]
  }

  /**
   * spp_fees findMany
   */
  export type spp_feesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * Filter, which spp_fees to fetch.
     */
    where?: spp_feesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_fees to fetch.
     */
    orderBy?: spp_feesOrderByWithRelationInput | spp_feesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing spp_fees.
     */
    cursor?: spp_feesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_fees.
     */
    skip?: number
    distinct?: Spp_feesScalarFieldEnum | Spp_feesScalarFieldEnum[]
  }

  /**
   * spp_fees create
   */
  export type spp_feesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * The data needed to create a spp_fees.
     */
    data: XOR<spp_feesCreateInput, spp_feesUncheckedCreateInput>
  }

  /**
   * spp_fees createMany
   */
  export type spp_feesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many spp_fees.
     */
    data: spp_feesCreateManyInput | spp_feesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * spp_fees createManyAndReturn
   */
  export type spp_feesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * The data used to create many spp_fees.
     */
    data: spp_feesCreateManyInput | spp_feesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * spp_fees update
   */
  export type spp_feesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * The data needed to update a spp_fees.
     */
    data: XOR<spp_feesUpdateInput, spp_feesUncheckedUpdateInput>
    /**
     * Choose, which spp_fees to update.
     */
    where: spp_feesWhereUniqueInput
  }

  /**
   * spp_fees updateMany
   */
  export type spp_feesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update spp_fees.
     */
    data: XOR<spp_feesUpdateManyMutationInput, spp_feesUncheckedUpdateManyInput>
    /**
     * Filter which spp_fees to update
     */
    where?: spp_feesWhereInput
    /**
     * Limit how many spp_fees to update.
     */
    limit?: number
  }

  /**
   * spp_fees updateManyAndReturn
   */
  export type spp_feesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * The data used to update spp_fees.
     */
    data: XOR<spp_feesUpdateManyMutationInput, spp_feesUncheckedUpdateManyInput>
    /**
     * Filter which spp_fees to update
     */
    where?: spp_feesWhereInput
    /**
     * Limit how many spp_fees to update.
     */
    limit?: number
  }

  /**
   * spp_fees upsert
   */
  export type spp_feesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * The filter to search for the spp_fees to update in case it exists.
     */
    where: spp_feesWhereUniqueInput
    /**
     * In case the spp_fees found by the `where` argument doesn't exist, create a new spp_fees with this data.
     */
    create: XOR<spp_feesCreateInput, spp_feesUncheckedCreateInput>
    /**
     * In case the spp_fees was found with the provided `where` argument, update it with this data.
     */
    update: XOR<spp_feesUpdateInput, spp_feesUncheckedUpdateInput>
  }

  /**
   * spp_fees delete
   */
  export type spp_feesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
    /**
     * Filter which spp_fees to delete.
     */
    where: spp_feesWhereUniqueInput
  }

  /**
   * spp_fees deleteMany
   */
  export type spp_feesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which spp_fees to delete
     */
    where?: spp_feesWhereInput
    /**
     * Limit how many spp_fees to delete.
     */
    limit?: number
  }

  /**
   * spp_fees.spp_bills
   */
  export type spp_fees$spp_billsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    where?: spp_billsWhereInput
    orderBy?: spp_billsOrderByWithRelationInput | spp_billsOrderByWithRelationInput[]
    cursor?: spp_billsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Spp_billsScalarFieldEnum | Spp_billsScalarFieldEnum[]
  }

  /**
   * spp_fees without action
   */
  export type spp_feesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_fees
     */
    select?: spp_feesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_fees
     */
    omit?: spp_feesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_feesInclude<ExtArgs> | null
  }


  /**
   * Model spp_bills
   */

  export type AggregateSpp_bills = {
    _count: Spp_billsCountAggregateOutputType | null
    _avg: Spp_billsAvgAggregateOutputType | null
    _sum: Spp_billsSumAggregateOutputType | null
    _min: Spp_billsMinAggregateOutputType | null
    _max: Spp_billsMaxAggregateOutputType | null
  }

  export type Spp_billsAvgAggregateOutputType = {
    month: number | null
    year: number | null
    amount_due: number | null
  }

  export type Spp_billsSumAggregateOutputType = {
    month: number | null
    year: number | null
    amount_due: number | null
  }

  export type Spp_billsMinAggregateOutputType = {
    id: string | null
    student_id: string | null
    spp_fee_id: string | null
    month: number | null
    year: number | null
    amount_due: number | null
    due_date: Date | null
    status: $Enums.SppBillStatus | null
    paid_at: Date | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
  }

  export type Spp_billsMaxAggregateOutputType = {
    id: string | null
    student_id: string | null
    spp_fee_id: string | null
    month: number | null
    year: number | null
    amount_due: number | null
    due_date: Date | null
    status: $Enums.SppBillStatus | null
    paid_at: Date | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
  }

  export type Spp_billsCountAggregateOutputType = {
    id: number
    student_id: number
    spp_fee_id: number
    month: number
    year: number
    amount_due: number
    due_date: number
    status: number
    paid_at: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    _all: number
  }


  export type Spp_billsAvgAggregateInputType = {
    month?: true
    year?: true
    amount_due?: true
  }

  export type Spp_billsSumAggregateInputType = {
    month?: true
    year?: true
    amount_due?: true
  }

  export type Spp_billsMinAggregateInputType = {
    id?: true
    student_id?: true
    spp_fee_id?: true
    month?: true
    year?: true
    amount_due?: true
    due_date?: true
    status?: true
    paid_at?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
  }

  export type Spp_billsMaxAggregateInputType = {
    id?: true
    student_id?: true
    spp_fee_id?: true
    month?: true
    year?: true
    amount_due?: true
    due_date?: true
    status?: true
    paid_at?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
  }

  export type Spp_billsCountAggregateInputType = {
    id?: true
    student_id?: true
    spp_fee_id?: true
    month?: true
    year?: true
    amount_due?: true
    due_date?: true
    status?: true
    paid_at?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    _all?: true
  }

  export type Spp_billsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which spp_bills to aggregate.
     */
    where?: spp_billsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_bills to fetch.
     */
    orderBy?: spp_billsOrderByWithRelationInput | spp_billsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: spp_billsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_bills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_bills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned spp_bills
    **/
    _count?: true | Spp_billsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Spp_billsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Spp_billsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Spp_billsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Spp_billsMaxAggregateInputType
  }

  export type GetSpp_billsAggregateType<T extends Spp_billsAggregateArgs> = {
        [P in keyof T & keyof AggregateSpp_bills]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSpp_bills[P]>
      : GetScalarType<T[P], AggregateSpp_bills[P]>
  }




  export type spp_billsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: spp_billsWhereInput
    orderBy?: spp_billsOrderByWithAggregationInput | spp_billsOrderByWithAggregationInput[]
    by: Spp_billsScalarFieldEnum[] | Spp_billsScalarFieldEnum
    having?: spp_billsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Spp_billsCountAggregateInputType | true
    _avg?: Spp_billsAvgAggregateInputType
    _sum?: Spp_billsSumAggregateInputType
    _min?: Spp_billsMinAggregateInputType
    _max?: Spp_billsMaxAggregateInputType
  }

  export type Spp_billsGroupByOutputType = {
    id: string
    student_id: string
    spp_fee_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date
    status: $Enums.SppBillStatus
    paid_at: Date | null
    created_at: Date
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    _count: Spp_billsCountAggregateOutputType | null
    _avg: Spp_billsAvgAggregateOutputType | null
    _sum: Spp_billsSumAggregateOutputType | null
    _min: Spp_billsMinAggregateOutputType | null
    _max: Spp_billsMaxAggregateOutputType | null
  }

  type GetSpp_billsGroupByPayload<T extends spp_billsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Spp_billsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Spp_billsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Spp_billsGroupByOutputType[P]>
            : GetScalarType<T[P], Spp_billsGroupByOutputType[P]>
        }
      >
    >


  export type spp_billsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    student_id?: boolean
    spp_fee_id?: boolean
    month?: boolean
    year?: boolean
    amount_due?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    payment_proof?: boolean | spp_bills$payment_proofArgs<ExtArgs>
    spp_fee?: boolean | spp_feesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["spp_bills"]>

  export type spp_billsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    student_id?: boolean
    spp_fee_id?: boolean
    month?: boolean
    year?: boolean
    amount_due?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    spp_fee?: boolean | spp_feesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["spp_bills"]>

  export type spp_billsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    student_id?: boolean
    spp_fee_id?: boolean
    month?: boolean
    year?: boolean
    amount_due?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    spp_fee?: boolean | spp_feesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["spp_bills"]>

  export type spp_billsSelectScalar = {
    id?: boolean
    student_id?: boolean
    spp_fee_id?: boolean
    month?: boolean
    year?: boolean
    amount_due?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
  }

  export type spp_billsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "student_id" | "spp_fee_id" | "month" | "year" | "amount_due" | "due_date" | "status" | "paid_at" | "created_at" | "created_by" | "updated_at" | "updated_by", ExtArgs["result"]["spp_bills"]>
  export type spp_billsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment_proof?: boolean | spp_bills$payment_proofArgs<ExtArgs>
    spp_fee?: boolean | spp_feesDefaultArgs<ExtArgs>
  }
  export type spp_billsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    spp_fee?: boolean | spp_feesDefaultArgs<ExtArgs>
  }
  export type spp_billsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    spp_fee?: boolean | spp_feesDefaultArgs<ExtArgs>
  }

  export type $spp_billsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "spp_bills"
    objects: {
      payment_proof: Prisma.$payment_proofPayload<ExtArgs> | null
      spp_fee: Prisma.$spp_feesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      student_id: string
      spp_fee_id: string
      month: number
      year: number
      amount_due: number
      due_date: Date
      status: $Enums.SppBillStatus
      paid_at: Date | null
      created_at: Date
      created_by: string | null
      updated_at: Date | null
      updated_by: string | null
    }, ExtArgs["result"]["spp_bills"]>
    composites: {}
  }

  type spp_billsGetPayload<S extends boolean | null | undefined | spp_billsDefaultArgs> = $Result.GetResult<Prisma.$spp_billsPayload, S>

  type spp_billsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<spp_billsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Spp_billsCountAggregateInputType | true
    }

  export interface spp_billsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['spp_bills'], meta: { name: 'spp_bills' } }
    /**
     * Find zero or one Spp_bills that matches the filter.
     * @param {spp_billsFindUniqueArgs} args - Arguments to find a Spp_bills
     * @example
     * // Get one Spp_bills
     * const spp_bills = await prisma.spp_bills.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends spp_billsFindUniqueArgs>(args: SelectSubset<T, spp_billsFindUniqueArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Spp_bills that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {spp_billsFindUniqueOrThrowArgs} args - Arguments to find a Spp_bills
     * @example
     * // Get one Spp_bills
     * const spp_bills = await prisma.spp_bills.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends spp_billsFindUniqueOrThrowArgs>(args: SelectSubset<T, spp_billsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Spp_bills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_billsFindFirstArgs} args - Arguments to find a Spp_bills
     * @example
     * // Get one Spp_bills
     * const spp_bills = await prisma.spp_bills.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends spp_billsFindFirstArgs>(args?: SelectSubset<T, spp_billsFindFirstArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Spp_bills that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_billsFindFirstOrThrowArgs} args - Arguments to find a Spp_bills
     * @example
     * // Get one Spp_bills
     * const spp_bills = await prisma.spp_bills.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends spp_billsFindFirstOrThrowArgs>(args?: SelectSubset<T, spp_billsFindFirstOrThrowArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Spp_bills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_billsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Spp_bills
     * const spp_bills = await prisma.spp_bills.findMany()
     * 
     * // Get first 10 Spp_bills
     * const spp_bills = await prisma.spp_bills.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const spp_billsWithIdOnly = await prisma.spp_bills.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends spp_billsFindManyArgs>(args?: SelectSubset<T, spp_billsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Spp_bills.
     * @param {spp_billsCreateArgs} args - Arguments to create a Spp_bills.
     * @example
     * // Create one Spp_bills
     * const Spp_bills = await prisma.spp_bills.create({
     *   data: {
     *     // ... data to create a Spp_bills
     *   }
     * })
     * 
     */
    create<T extends spp_billsCreateArgs>(args: SelectSubset<T, spp_billsCreateArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Spp_bills.
     * @param {spp_billsCreateManyArgs} args - Arguments to create many Spp_bills.
     * @example
     * // Create many Spp_bills
     * const spp_bills = await prisma.spp_bills.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends spp_billsCreateManyArgs>(args?: SelectSubset<T, spp_billsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Spp_bills and returns the data saved in the database.
     * @param {spp_billsCreateManyAndReturnArgs} args - Arguments to create many Spp_bills.
     * @example
     * // Create many Spp_bills
     * const spp_bills = await prisma.spp_bills.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Spp_bills and only return the `id`
     * const spp_billsWithIdOnly = await prisma.spp_bills.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends spp_billsCreateManyAndReturnArgs>(args?: SelectSubset<T, spp_billsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Spp_bills.
     * @param {spp_billsDeleteArgs} args - Arguments to delete one Spp_bills.
     * @example
     * // Delete one Spp_bills
     * const Spp_bills = await prisma.spp_bills.delete({
     *   where: {
     *     // ... filter to delete one Spp_bills
     *   }
     * })
     * 
     */
    delete<T extends spp_billsDeleteArgs>(args: SelectSubset<T, spp_billsDeleteArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Spp_bills.
     * @param {spp_billsUpdateArgs} args - Arguments to update one Spp_bills.
     * @example
     * // Update one Spp_bills
     * const spp_bills = await prisma.spp_bills.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends spp_billsUpdateArgs>(args: SelectSubset<T, spp_billsUpdateArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Spp_bills.
     * @param {spp_billsDeleteManyArgs} args - Arguments to filter Spp_bills to delete.
     * @example
     * // Delete a few Spp_bills
     * const { count } = await prisma.spp_bills.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends spp_billsDeleteManyArgs>(args?: SelectSubset<T, spp_billsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Spp_bills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_billsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Spp_bills
     * const spp_bills = await prisma.spp_bills.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends spp_billsUpdateManyArgs>(args: SelectSubset<T, spp_billsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Spp_bills and returns the data updated in the database.
     * @param {spp_billsUpdateManyAndReturnArgs} args - Arguments to update many Spp_bills.
     * @example
     * // Update many Spp_bills
     * const spp_bills = await prisma.spp_bills.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Spp_bills and only return the `id`
     * const spp_billsWithIdOnly = await prisma.spp_bills.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends spp_billsUpdateManyAndReturnArgs>(args: SelectSubset<T, spp_billsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Spp_bills.
     * @param {spp_billsUpsertArgs} args - Arguments to update or create a Spp_bills.
     * @example
     * // Update or create a Spp_bills
     * const spp_bills = await prisma.spp_bills.upsert({
     *   create: {
     *     // ... data to create a Spp_bills
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Spp_bills we want to update
     *   }
     * })
     */
    upsert<T extends spp_billsUpsertArgs>(args: SelectSubset<T, spp_billsUpsertArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Spp_bills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_billsCountArgs} args - Arguments to filter Spp_bills to count.
     * @example
     * // Count the number of Spp_bills
     * const count = await prisma.spp_bills.count({
     *   where: {
     *     // ... the filter for the Spp_bills we want to count
     *   }
     * })
    **/
    count<T extends spp_billsCountArgs>(
      args?: Subset<T, spp_billsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Spp_billsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Spp_bills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Spp_billsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Spp_billsAggregateArgs>(args: Subset<T, Spp_billsAggregateArgs>): Prisma.PrismaPromise<GetSpp_billsAggregateType<T>>

    /**
     * Group by Spp_bills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {spp_billsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends spp_billsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: spp_billsGroupByArgs['orderBy'] }
        : { orderBy?: spp_billsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, spp_billsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSpp_billsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the spp_bills model
   */
  readonly fields: spp_billsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for spp_bills.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__spp_billsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment_proof<T extends spp_bills$payment_proofArgs<ExtArgs> = {}>(args?: Subset<T, spp_bills$payment_proofArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    spp_fee<T extends spp_feesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, spp_feesDefaultArgs<ExtArgs>>): Prisma__spp_feesClient<$Result.GetResult<Prisma.$spp_feesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the spp_bills model
   */
  interface spp_billsFieldRefs {
    readonly id: FieldRef<"spp_bills", 'String'>
    readonly student_id: FieldRef<"spp_bills", 'String'>
    readonly spp_fee_id: FieldRef<"spp_bills", 'String'>
    readonly month: FieldRef<"spp_bills", 'Int'>
    readonly year: FieldRef<"spp_bills", 'Int'>
    readonly amount_due: FieldRef<"spp_bills", 'Int'>
    readonly due_date: FieldRef<"spp_bills", 'DateTime'>
    readonly status: FieldRef<"spp_bills", 'SppBillStatus'>
    readonly paid_at: FieldRef<"spp_bills", 'DateTime'>
    readonly created_at: FieldRef<"spp_bills", 'DateTime'>
    readonly created_by: FieldRef<"spp_bills", 'String'>
    readonly updated_at: FieldRef<"spp_bills", 'DateTime'>
    readonly updated_by: FieldRef<"spp_bills", 'String'>
  }
    

  // Custom InputTypes
  /**
   * spp_bills findUnique
   */
  export type spp_billsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * Filter, which spp_bills to fetch.
     */
    where: spp_billsWhereUniqueInput
  }

  /**
   * spp_bills findUniqueOrThrow
   */
  export type spp_billsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * Filter, which spp_bills to fetch.
     */
    where: spp_billsWhereUniqueInput
  }

  /**
   * spp_bills findFirst
   */
  export type spp_billsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * Filter, which spp_bills to fetch.
     */
    where?: spp_billsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_bills to fetch.
     */
    orderBy?: spp_billsOrderByWithRelationInput | spp_billsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for spp_bills.
     */
    cursor?: spp_billsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_bills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_bills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of spp_bills.
     */
    distinct?: Spp_billsScalarFieldEnum | Spp_billsScalarFieldEnum[]
  }

  /**
   * spp_bills findFirstOrThrow
   */
  export type spp_billsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * Filter, which spp_bills to fetch.
     */
    where?: spp_billsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_bills to fetch.
     */
    orderBy?: spp_billsOrderByWithRelationInput | spp_billsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for spp_bills.
     */
    cursor?: spp_billsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_bills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_bills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of spp_bills.
     */
    distinct?: Spp_billsScalarFieldEnum | Spp_billsScalarFieldEnum[]
  }

  /**
   * spp_bills findMany
   */
  export type spp_billsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * Filter, which spp_bills to fetch.
     */
    where?: spp_billsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of spp_bills to fetch.
     */
    orderBy?: spp_billsOrderByWithRelationInput | spp_billsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing spp_bills.
     */
    cursor?: spp_billsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` spp_bills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` spp_bills.
     */
    skip?: number
    distinct?: Spp_billsScalarFieldEnum | Spp_billsScalarFieldEnum[]
  }

  /**
   * spp_bills create
   */
  export type spp_billsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * The data needed to create a spp_bills.
     */
    data: XOR<spp_billsCreateInput, spp_billsUncheckedCreateInput>
  }

  /**
   * spp_bills createMany
   */
  export type spp_billsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many spp_bills.
     */
    data: spp_billsCreateManyInput | spp_billsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * spp_bills createManyAndReturn
   */
  export type spp_billsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * The data used to create many spp_bills.
     */
    data: spp_billsCreateManyInput | spp_billsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * spp_bills update
   */
  export type spp_billsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * The data needed to update a spp_bills.
     */
    data: XOR<spp_billsUpdateInput, spp_billsUncheckedUpdateInput>
    /**
     * Choose, which spp_bills to update.
     */
    where: spp_billsWhereUniqueInput
  }

  /**
   * spp_bills updateMany
   */
  export type spp_billsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update spp_bills.
     */
    data: XOR<spp_billsUpdateManyMutationInput, spp_billsUncheckedUpdateManyInput>
    /**
     * Filter which spp_bills to update
     */
    where?: spp_billsWhereInput
    /**
     * Limit how many spp_bills to update.
     */
    limit?: number
  }

  /**
   * spp_bills updateManyAndReturn
   */
  export type spp_billsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * The data used to update spp_bills.
     */
    data: XOR<spp_billsUpdateManyMutationInput, spp_billsUncheckedUpdateManyInput>
    /**
     * Filter which spp_bills to update
     */
    where?: spp_billsWhereInput
    /**
     * Limit how many spp_bills to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * spp_bills upsert
   */
  export type spp_billsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * The filter to search for the spp_bills to update in case it exists.
     */
    where: spp_billsWhereUniqueInput
    /**
     * In case the spp_bills found by the `where` argument doesn't exist, create a new spp_bills with this data.
     */
    create: XOR<spp_billsCreateInput, spp_billsUncheckedCreateInput>
    /**
     * In case the spp_bills was found with the provided `where` argument, update it with this data.
     */
    update: XOR<spp_billsUpdateInput, spp_billsUncheckedUpdateInput>
  }

  /**
   * spp_bills delete
   */
  export type spp_billsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    /**
     * Filter which spp_bills to delete.
     */
    where: spp_billsWhereUniqueInput
  }

  /**
   * spp_bills deleteMany
   */
  export type spp_billsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which spp_bills to delete
     */
    where?: spp_billsWhereInput
    /**
     * Limit how many spp_bills to delete.
     */
    limit?: number
  }

  /**
   * spp_bills.payment_proof
   */
  export type spp_bills$payment_proofArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    where?: payment_proofWhereInput
  }

  /**
   * spp_bills without action
   */
  export type spp_billsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
  }


  /**
   * Model invoices
   */

  export type AggregateInvoices = {
    _count: InvoicesCountAggregateOutputType | null
    _avg: InvoicesAvgAggregateOutputType | null
    _sum: InvoicesSumAggregateOutputType | null
    _min: InvoicesMinAggregateOutputType | null
    _max: InvoicesMaxAggregateOutputType | null
  }

  export type InvoicesAvgAggregateOutputType = {
    total_amount: number | null
  }

  export type InvoicesSumAggregateOutputType = {
    total_amount: number | null
  }

  export type InvoicesMinAggregateOutputType = {
    id: string | null
    invoice_number: string | null
    school_id: string | null
    student_id: string | null
    issue_date: Date | null
    due_date: Date | null
    status: $Enums.InvoiceStatus | null
    paid_at: Date | null
    transaction_ref: string | null
    total_amount: number | null
    payment_type_id: string | null
    description: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
  }

  export type InvoicesMaxAggregateOutputType = {
    id: string | null
    invoice_number: string | null
    school_id: string | null
    student_id: string | null
    issue_date: Date | null
    due_date: Date | null
    status: $Enums.InvoiceStatus | null
    paid_at: Date | null
    transaction_ref: string | null
    total_amount: number | null
    payment_type_id: string | null
    description: string | null
    created_at: Date | null
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
  }

  export type InvoicesCountAggregateOutputType = {
    id: number
    invoice_number: number
    school_id: number
    student_id: number
    issue_date: number
    due_date: number
    status: number
    paid_at: number
    transaction_ref: number
    total_amount: number
    payment_type_id: number
    description: number
    created_at: number
    created_by: number
    updated_at: number
    updated_by: number
    deleted_at: number
    deleted_by: number
    _all: number
  }


  export type InvoicesAvgAggregateInputType = {
    total_amount?: true
  }

  export type InvoicesSumAggregateInputType = {
    total_amount?: true
  }

  export type InvoicesMinAggregateInputType = {
    id?: true
    invoice_number?: true
    school_id?: true
    student_id?: true
    issue_date?: true
    due_date?: true
    status?: true
    paid_at?: true
    transaction_ref?: true
    total_amount?: true
    payment_type_id?: true
    description?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
  }

  export type InvoicesMaxAggregateInputType = {
    id?: true
    invoice_number?: true
    school_id?: true
    student_id?: true
    issue_date?: true
    due_date?: true
    status?: true
    paid_at?: true
    transaction_ref?: true
    total_amount?: true
    payment_type_id?: true
    description?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
  }

  export type InvoicesCountAggregateInputType = {
    id?: true
    invoice_number?: true
    school_id?: true
    student_id?: true
    issue_date?: true
    due_date?: true
    status?: true
    paid_at?: true
    transaction_ref?: true
    total_amount?: true
    payment_type_id?: true
    description?: true
    created_at?: true
    created_by?: true
    updated_at?: true
    updated_by?: true
    deleted_at?: true
    deleted_by?: true
    _all?: true
  }

  export type InvoicesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which invoices to aggregate.
     */
    where?: invoicesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of invoices to fetch.
     */
    orderBy?: invoicesOrderByWithRelationInput | invoicesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: invoicesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` invoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned invoices
    **/
    _count?: true | InvoicesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InvoicesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InvoicesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InvoicesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InvoicesMaxAggregateInputType
  }

  export type GetInvoicesAggregateType<T extends InvoicesAggregateArgs> = {
        [P in keyof T & keyof AggregateInvoices]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInvoices[P]>
      : GetScalarType<T[P], AggregateInvoices[P]>
  }




  export type invoicesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: invoicesWhereInput
    orderBy?: invoicesOrderByWithAggregationInput | invoicesOrderByWithAggregationInput[]
    by: InvoicesScalarFieldEnum[] | InvoicesScalarFieldEnum
    having?: invoicesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InvoicesCountAggregateInputType | true
    _avg?: InvoicesAvgAggregateInputType
    _sum?: InvoicesSumAggregateInputType
    _min?: InvoicesMinAggregateInputType
    _max?: InvoicesMaxAggregateInputType
  }

  export type InvoicesGroupByOutputType = {
    id: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date
    due_date: Date | null
    status: $Enums.InvoiceStatus
    paid_at: Date | null
    transaction_ref: string | null
    total_amount: number
    payment_type_id: string | null
    description: string | null
    created_at: Date
    created_by: string | null
    updated_at: Date | null
    updated_by: string | null
    deleted_at: Date | null
    deleted_by: string | null
    _count: InvoicesCountAggregateOutputType | null
    _avg: InvoicesAvgAggregateOutputType | null
    _sum: InvoicesSumAggregateOutputType | null
    _min: InvoicesMinAggregateOutputType | null
    _max: InvoicesMaxAggregateOutputType | null
  }

  type GetInvoicesGroupByPayload<T extends invoicesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InvoicesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InvoicesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InvoicesGroupByOutputType[P]>
            : GetScalarType<T[P], InvoicesGroupByOutputType[P]>
        }
      >
    >


  export type invoicesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_number?: boolean
    school_id?: boolean
    student_id?: boolean
    issue_date?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    transaction_ref?: boolean
    total_amount?: boolean
    payment_type_id?: boolean
    description?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
    payment_type?: boolean | invoices$payment_typeArgs<ExtArgs>
    payment_proof?: boolean | invoices$payment_proofArgs<ExtArgs>
    payment_histories?: boolean | invoices$payment_historiesArgs<ExtArgs>
    virtual_account?: boolean | invoices$virtual_accountArgs<ExtArgs>
    _count?: boolean | InvoicesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["invoices"]>

  export type invoicesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_number?: boolean
    school_id?: boolean
    student_id?: boolean
    issue_date?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    transaction_ref?: boolean
    total_amount?: boolean
    payment_type_id?: boolean
    description?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
    payment_type?: boolean | invoices$payment_typeArgs<ExtArgs>
  }, ExtArgs["result"]["invoices"]>

  export type invoicesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_number?: boolean
    school_id?: boolean
    student_id?: boolean
    issue_date?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    transaction_ref?: boolean
    total_amount?: boolean
    payment_type_id?: boolean
    description?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
    payment_type?: boolean | invoices$payment_typeArgs<ExtArgs>
  }, ExtArgs["result"]["invoices"]>

  export type invoicesSelectScalar = {
    id?: boolean
    invoice_number?: boolean
    school_id?: boolean
    student_id?: boolean
    issue_date?: boolean
    due_date?: boolean
    status?: boolean
    paid_at?: boolean
    transaction_ref?: boolean
    total_amount?: boolean
    payment_type_id?: boolean
    description?: boolean
    created_at?: boolean
    created_by?: boolean
    updated_at?: boolean
    updated_by?: boolean
    deleted_at?: boolean
    deleted_by?: boolean
  }

  export type invoicesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invoice_number" | "school_id" | "student_id" | "issue_date" | "due_date" | "status" | "paid_at" | "transaction_ref" | "total_amount" | "payment_type_id" | "description" | "created_at" | "created_by" | "updated_at" | "updated_by" | "deleted_at" | "deleted_by", ExtArgs["result"]["invoices"]>
  export type invoicesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment_type?: boolean | invoices$payment_typeArgs<ExtArgs>
    payment_proof?: boolean | invoices$payment_proofArgs<ExtArgs>
    payment_histories?: boolean | invoices$payment_historiesArgs<ExtArgs>
    virtual_account?: boolean | invoices$virtual_accountArgs<ExtArgs>
    _count?: boolean | InvoicesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type invoicesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment_type?: boolean | invoices$payment_typeArgs<ExtArgs>
  }
  export type invoicesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payment_type?: boolean | invoices$payment_typeArgs<ExtArgs>
  }

  export type $invoicesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "invoices"
    objects: {
      payment_type: Prisma.$payment_typesPayload<ExtArgs> | null
      payment_proof: Prisma.$payment_proofPayload<ExtArgs> | null
      payment_histories: Prisma.$payment_historiesPayload<ExtArgs>[]
      virtual_account: Prisma.$virtual_accountPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      invoice_number: string
      school_id: string
      student_id: string
      issue_date: Date
      due_date: Date | null
      status: $Enums.InvoiceStatus
      paid_at: Date | null
      transaction_ref: string | null
      total_amount: number
      payment_type_id: string | null
      description: string | null
      created_at: Date
      created_by: string | null
      updated_at: Date | null
      updated_by: string | null
      deleted_at: Date | null
      deleted_by: string | null
    }, ExtArgs["result"]["invoices"]>
    composites: {}
  }

  type invoicesGetPayload<S extends boolean | null | undefined | invoicesDefaultArgs> = $Result.GetResult<Prisma.$invoicesPayload, S>

  type invoicesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<invoicesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InvoicesCountAggregateInputType | true
    }

  export interface invoicesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['invoices'], meta: { name: 'invoices' } }
    /**
     * Find zero or one Invoices that matches the filter.
     * @param {invoicesFindUniqueArgs} args - Arguments to find a Invoices
     * @example
     * // Get one Invoices
     * const invoices = await prisma.invoices.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends invoicesFindUniqueArgs>(args: SelectSubset<T, invoicesFindUniqueArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Invoices that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {invoicesFindUniqueOrThrowArgs} args - Arguments to find a Invoices
     * @example
     * // Get one Invoices
     * const invoices = await prisma.invoices.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends invoicesFindUniqueOrThrowArgs>(args: SelectSubset<T, invoicesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Invoices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {invoicesFindFirstArgs} args - Arguments to find a Invoices
     * @example
     * // Get one Invoices
     * const invoices = await prisma.invoices.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends invoicesFindFirstArgs>(args?: SelectSubset<T, invoicesFindFirstArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Invoices that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {invoicesFindFirstOrThrowArgs} args - Arguments to find a Invoices
     * @example
     * // Get one Invoices
     * const invoices = await prisma.invoices.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends invoicesFindFirstOrThrowArgs>(args?: SelectSubset<T, invoicesFindFirstOrThrowArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Invoices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {invoicesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Invoices
     * const invoices = await prisma.invoices.findMany()
     * 
     * // Get first 10 Invoices
     * const invoices = await prisma.invoices.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const invoicesWithIdOnly = await prisma.invoices.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends invoicesFindManyArgs>(args?: SelectSubset<T, invoicesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Invoices.
     * @param {invoicesCreateArgs} args - Arguments to create a Invoices.
     * @example
     * // Create one Invoices
     * const Invoices = await prisma.invoices.create({
     *   data: {
     *     // ... data to create a Invoices
     *   }
     * })
     * 
     */
    create<T extends invoicesCreateArgs>(args: SelectSubset<T, invoicesCreateArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Invoices.
     * @param {invoicesCreateManyArgs} args - Arguments to create many Invoices.
     * @example
     * // Create many Invoices
     * const invoices = await prisma.invoices.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends invoicesCreateManyArgs>(args?: SelectSubset<T, invoicesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Invoices and returns the data saved in the database.
     * @param {invoicesCreateManyAndReturnArgs} args - Arguments to create many Invoices.
     * @example
     * // Create many Invoices
     * const invoices = await prisma.invoices.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Invoices and only return the `id`
     * const invoicesWithIdOnly = await prisma.invoices.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends invoicesCreateManyAndReturnArgs>(args?: SelectSubset<T, invoicesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Invoices.
     * @param {invoicesDeleteArgs} args - Arguments to delete one Invoices.
     * @example
     * // Delete one Invoices
     * const Invoices = await prisma.invoices.delete({
     *   where: {
     *     // ... filter to delete one Invoices
     *   }
     * })
     * 
     */
    delete<T extends invoicesDeleteArgs>(args: SelectSubset<T, invoicesDeleteArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Invoices.
     * @param {invoicesUpdateArgs} args - Arguments to update one Invoices.
     * @example
     * // Update one Invoices
     * const invoices = await prisma.invoices.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends invoicesUpdateArgs>(args: SelectSubset<T, invoicesUpdateArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Invoices.
     * @param {invoicesDeleteManyArgs} args - Arguments to filter Invoices to delete.
     * @example
     * // Delete a few Invoices
     * const { count } = await prisma.invoices.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends invoicesDeleteManyArgs>(args?: SelectSubset<T, invoicesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Invoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {invoicesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Invoices
     * const invoices = await prisma.invoices.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends invoicesUpdateManyArgs>(args: SelectSubset<T, invoicesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Invoices and returns the data updated in the database.
     * @param {invoicesUpdateManyAndReturnArgs} args - Arguments to update many Invoices.
     * @example
     * // Update many Invoices
     * const invoices = await prisma.invoices.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Invoices and only return the `id`
     * const invoicesWithIdOnly = await prisma.invoices.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends invoicesUpdateManyAndReturnArgs>(args: SelectSubset<T, invoicesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Invoices.
     * @param {invoicesUpsertArgs} args - Arguments to update or create a Invoices.
     * @example
     * // Update or create a Invoices
     * const invoices = await prisma.invoices.upsert({
     *   create: {
     *     // ... data to create a Invoices
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Invoices we want to update
     *   }
     * })
     */
    upsert<T extends invoicesUpsertArgs>(args: SelectSubset<T, invoicesUpsertArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Invoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {invoicesCountArgs} args - Arguments to filter Invoices to count.
     * @example
     * // Count the number of Invoices
     * const count = await prisma.invoices.count({
     *   where: {
     *     // ... the filter for the Invoices we want to count
     *   }
     * })
    **/
    count<T extends invoicesCountArgs>(
      args?: Subset<T, invoicesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InvoicesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Invoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InvoicesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InvoicesAggregateArgs>(args: Subset<T, InvoicesAggregateArgs>): Prisma.PrismaPromise<GetInvoicesAggregateType<T>>

    /**
     * Group by Invoices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {invoicesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends invoicesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: invoicesGroupByArgs['orderBy'] }
        : { orderBy?: invoicesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, invoicesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInvoicesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the invoices model
   */
  readonly fields: invoicesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for invoices.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__invoicesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    payment_type<T extends invoices$payment_typeArgs<ExtArgs> = {}>(args?: Subset<T, invoices$payment_typeArgs<ExtArgs>>): Prisma__payment_typesClient<$Result.GetResult<Prisma.$payment_typesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    payment_proof<T extends invoices$payment_proofArgs<ExtArgs> = {}>(args?: Subset<T, invoices$payment_proofArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    payment_histories<T extends invoices$payment_historiesArgs<ExtArgs> = {}>(args?: Subset<T, invoices$payment_historiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    virtual_account<T extends invoices$virtual_accountArgs<ExtArgs> = {}>(args?: Subset<T, invoices$virtual_accountArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the invoices model
   */
  interface invoicesFieldRefs {
    readonly id: FieldRef<"invoices", 'String'>
    readonly invoice_number: FieldRef<"invoices", 'String'>
    readonly school_id: FieldRef<"invoices", 'String'>
    readonly student_id: FieldRef<"invoices", 'String'>
    readonly issue_date: FieldRef<"invoices", 'DateTime'>
    readonly due_date: FieldRef<"invoices", 'DateTime'>
    readonly status: FieldRef<"invoices", 'InvoiceStatus'>
    readonly paid_at: FieldRef<"invoices", 'DateTime'>
    readonly transaction_ref: FieldRef<"invoices", 'String'>
    readonly total_amount: FieldRef<"invoices", 'Int'>
    readonly payment_type_id: FieldRef<"invoices", 'String'>
    readonly description: FieldRef<"invoices", 'String'>
    readonly created_at: FieldRef<"invoices", 'DateTime'>
    readonly created_by: FieldRef<"invoices", 'String'>
    readonly updated_at: FieldRef<"invoices", 'DateTime'>
    readonly updated_by: FieldRef<"invoices", 'String'>
    readonly deleted_at: FieldRef<"invoices", 'DateTime'>
    readonly deleted_by: FieldRef<"invoices", 'String'>
  }
    

  // Custom InputTypes
  /**
   * invoices findUnique
   */
  export type invoicesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * Filter, which invoices to fetch.
     */
    where: invoicesWhereUniqueInput
  }

  /**
   * invoices findUniqueOrThrow
   */
  export type invoicesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * Filter, which invoices to fetch.
     */
    where: invoicesWhereUniqueInput
  }

  /**
   * invoices findFirst
   */
  export type invoicesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * Filter, which invoices to fetch.
     */
    where?: invoicesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of invoices to fetch.
     */
    orderBy?: invoicesOrderByWithRelationInput | invoicesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for invoices.
     */
    cursor?: invoicesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` invoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of invoices.
     */
    distinct?: InvoicesScalarFieldEnum | InvoicesScalarFieldEnum[]
  }

  /**
   * invoices findFirstOrThrow
   */
  export type invoicesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * Filter, which invoices to fetch.
     */
    where?: invoicesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of invoices to fetch.
     */
    orderBy?: invoicesOrderByWithRelationInput | invoicesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for invoices.
     */
    cursor?: invoicesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` invoices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of invoices.
     */
    distinct?: InvoicesScalarFieldEnum | InvoicesScalarFieldEnum[]
  }

  /**
   * invoices findMany
   */
  export type invoicesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * Filter, which invoices to fetch.
     */
    where?: invoicesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of invoices to fetch.
     */
    orderBy?: invoicesOrderByWithRelationInput | invoicesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing invoices.
     */
    cursor?: invoicesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` invoices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` invoices.
     */
    skip?: number
    distinct?: InvoicesScalarFieldEnum | InvoicesScalarFieldEnum[]
  }

  /**
   * invoices create
   */
  export type invoicesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * The data needed to create a invoices.
     */
    data: XOR<invoicesCreateInput, invoicesUncheckedCreateInput>
  }

  /**
   * invoices createMany
   */
  export type invoicesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many invoices.
     */
    data: invoicesCreateManyInput | invoicesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * invoices createManyAndReturn
   */
  export type invoicesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * The data used to create many invoices.
     */
    data: invoicesCreateManyInput | invoicesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * invoices update
   */
  export type invoicesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * The data needed to update a invoices.
     */
    data: XOR<invoicesUpdateInput, invoicesUncheckedUpdateInput>
    /**
     * Choose, which invoices to update.
     */
    where: invoicesWhereUniqueInput
  }

  /**
   * invoices updateMany
   */
  export type invoicesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update invoices.
     */
    data: XOR<invoicesUpdateManyMutationInput, invoicesUncheckedUpdateManyInput>
    /**
     * Filter which invoices to update
     */
    where?: invoicesWhereInput
    /**
     * Limit how many invoices to update.
     */
    limit?: number
  }

  /**
   * invoices updateManyAndReturn
   */
  export type invoicesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * The data used to update invoices.
     */
    data: XOR<invoicesUpdateManyMutationInput, invoicesUncheckedUpdateManyInput>
    /**
     * Filter which invoices to update
     */
    where?: invoicesWhereInput
    /**
     * Limit how many invoices to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * invoices upsert
   */
  export type invoicesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * The filter to search for the invoices to update in case it exists.
     */
    where: invoicesWhereUniqueInput
    /**
     * In case the invoices found by the `where` argument doesn't exist, create a new invoices with this data.
     */
    create: XOR<invoicesCreateInput, invoicesUncheckedCreateInput>
    /**
     * In case the invoices was found with the provided `where` argument, update it with this data.
     */
    update: XOR<invoicesUpdateInput, invoicesUncheckedUpdateInput>
  }

  /**
   * invoices delete
   */
  export type invoicesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    /**
     * Filter which invoices to delete.
     */
    where: invoicesWhereUniqueInput
  }

  /**
   * invoices deleteMany
   */
  export type invoicesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which invoices to delete
     */
    where?: invoicesWhereInput
    /**
     * Limit how many invoices to delete.
     */
    limit?: number
  }

  /**
   * invoices.payment_type
   */
  export type invoices$payment_typeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_types
     */
    select?: payment_typesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_types
     */
    omit?: payment_typesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_typesInclude<ExtArgs> | null
    where?: payment_typesWhereInput
  }

  /**
   * invoices.payment_proof
   */
  export type invoices$payment_proofArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    where?: payment_proofWhereInput
  }

  /**
   * invoices.payment_histories
   */
  export type invoices$payment_historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    where?: payment_historiesWhereInput
    orderBy?: payment_historiesOrderByWithRelationInput | payment_historiesOrderByWithRelationInput[]
    cursor?: payment_historiesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Payment_historiesScalarFieldEnum | Payment_historiesScalarFieldEnum[]
  }

  /**
   * invoices.virtual_account
   */
  export type invoices$virtual_accountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    where?: virtual_accountWhereInput
    orderBy?: virtual_accountOrderByWithRelationInput | virtual_accountOrderByWithRelationInput[]
    cursor?: virtual_accountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Virtual_accountScalarFieldEnum | Virtual_accountScalarFieldEnum[]
  }

  /**
   * invoices without action
   */
  export type invoicesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
  }


  /**
   * Model payment_proof
   */

  export type AggregatePayment_proof = {
    _count: Payment_proofCountAggregateOutputType | null
    _min: Payment_proofMinAggregateOutputType | null
    _max: Payment_proofMaxAggregateOutputType | null
  }

  export type Payment_proofMinAggregateOutputType = {
    id: string | null
    invoice_id: string | null
    spp_bill_id: string | null
    payment_date: Date | null
    payment_method: $Enums.PaymentMethod | null
    payment_proof: string | null
    created_at: Date | null
    created_by: string | null
  }

  export type Payment_proofMaxAggregateOutputType = {
    id: string | null
    invoice_id: string | null
    spp_bill_id: string | null
    payment_date: Date | null
    payment_method: $Enums.PaymentMethod | null
    payment_proof: string | null
    created_at: Date | null
    created_by: string | null
  }

  export type Payment_proofCountAggregateOutputType = {
    id: number
    invoice_id: number
    spp_bill_id: number
    payment_date: number
    payment_method: number
    payment_proof: number
    payment_info: number
    created_at: number
    created_by: number
    _all: number
  }


  export type Payment_proofMinAggregateInputType = {
    id?: true
    invoice_id?: true
    spp_bill_id?: true
    payment_date?: true
    payment_method?: true
    payment_proof?: true
    created_at?: true
    created_by?: true
  }

  export type Payment_proofMaxAggregateInputType = {
    id?: true
    invoice_id?: true
    spp_bill_id?: true
    payment_date?: true
    payment_method?: true
    payment_proof?: true
    created_at?: true
    created_by?: true
  }

  export type Payment_proofCountAggregateInputType = {
    id?: true
    invoice_id?: true
    spp_bill_id?: true
    payment_date?: true
    payment_method?: true
    payment_proof?: true
    payment_info?: true
    created_at?: true
    created_by?: true
    _all?: true
  }

  export type Payment_proofAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which payment_proof to aggregate.
     */
    where?: payment_proofWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_proofs to fetch.
     */
    orderBy?: payment_proofOrderByWithRelationInput | payment_proofOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: payment_proofWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_proofs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_proofs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned payment_proofs
    **/
    _count?: true | Payment_proofCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Payment_proofMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Payment_proofMaxAggregateInputType
  }

  export type GetPayment_proofAggregateType<T extends Payment_proofAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment_proof]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment_proof[P]>
      : GetScalarType<T[P], AggregatePayment_proof[P]>
  }




  export type payment_proofGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: payment_proofWhereInput
    orderBy?: payment_proofOrderByWithAggregationInput | payment_proofOrderByWithAggregationInput[]
    by: Payment_proofScalarFieldEnum[] | Payment_proofScalarFieldEnum
    having?: payment_proofScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Payment_proofCountAggregateInputType | true
    _min?: Payment_proofMinAggregateInputType
    _max?: Payment_proofMaxAggregateInputType
  }

  export type Payment_proofGroupByOutputType = {
    id: string
    invoice_id: string | null
    spp_bill_id: string | null
    payment_date: Date
    payment_method: $Enums.PaymentMethod | null
    payment_proof: string | null
    payment_info: JsonValue | null
    created_at: Date
    created_by: string | null
    _count: Payment_proofCountAggregateOutputType | null
    _min: Payment_proofMinAggregateOutputType | null
    _max: Payment_proofMaxAggregateOutputType | null
  }

  type GetPayment_proofGroupByPayload<T extends payment_proofGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Payment_proofGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Payment_proofGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Payment_proofGroupByOutputType[P]>
            : GetScalarType<T[P], Payment_proofGroupByOutputType[P]>
        }
      >
    >


  export type payment_proofSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_id?: boolean
    spp_bill_id?: boolean
    payment_date?: boolean
    payment_method?: boolean
    payment_proof?: boolean
    payment_info?: boolean
    created_at?: boolean
    created_by?: boolean
    invoice?: boolean | payment_proof$invoiceArgs<ExtArgs>
    spp_bill?: boolean | payment_proof$spp_billArgs<ExtArgs>
  }, ExtArgs["result"]["payment_proof"]>

  export type payment_proofSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_id?: boolean
    spp_bill_id?: boolean
    payment_date?: boolean
    payment_method?: boolean
    payment_proof?: boolean
    payment_info?: boolean
    created_at?: boolean
    created_by?: boolean
    invoice?: boolean | payment_proof$invoiceArgs<ExtArgs>
    spp_bill?: boolean | payment_proof$spp_billArgs<ExtArgs>
  }, ExtArgs["result"]["payment_proof"]>

  export type payment_proofSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_id?: boolean
    spp_bill_id?: boolean
    payment_date?: boolean
    payment_method?: boolean
    payment_proof?: boolean
    payment_info?: boolean
    created_at?: boolean
    created_by?: boolean
    invoice?: boolean | payment_proof$invoiceArgs<ExtArgs>
    spp_bill?: boolean | payment_proof$spp_billArgs<ExtArgs>
  }, ExtArgs["result"]["payment_proof"]>

  export type payment_proofSelectScalar = {
    id?: boolean
    invoice_id?: boolean
    spp_bill_id?: boolean
    payment_date?: boolean
    payment_method?: boolean
    payment_proof?: boolean
    payment_info?: boolean
    created_at?: boolean
    created_by?: boolean
  }

  export type payment_proofOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invoice_id" | "spp_bill_id" | "payment_date" | "payment_method" | "payment_proof" | "payment_info" | "created_at" | "created_by", ExtArgs["result"]["payment_proof"]>
  export type payment_proofInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | payment_proof$invoiceArgs<ExtArgs>
    spp_bill?: boolean | payment_proof$spp_billArgs<ExtArgs>
  }
  export type payment_proofIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | payment_proof$invoiceArgs<ExtArgs>
    spp_bill?: boolean | payment_proof$spp_billArgs<ExtArgs>
  }
  export type payment_proofIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | payment_proof$invoiceArgs<ExtArgs>
    spp_bill?: boolean | payment_proof$spp_billArgs<ExtArgs>
  }

  export type $payment_proofPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "payment_proof"
    objects: {
      invoice: Prisma.$invoicesPayload<ExtArgs> | null
      spp_bill: Prisma.$spp_billsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      invoice_id: string | null
      spp_bill_id: string | null
      payment_date: Date
      payment_method: $Enums.PaymentMethod | null
      payment_proof: string | null
      payment_info: Prisma.JsonValue | null
      created_at: Date
      created_by: string | null
    }, ExtArgs["result"]["payment_proof"]>
    composites: {}
  }

  type payment_proofGetPayload<S extends boolean | null | undefined | payment_proofDefaultArgs> = $Result.GetResult<Prisma.$payment_proofPayload, S>

  type payment_proofCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<payment_proofFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Payment_proofCountAggregateInputType | true
    }

  export interface payment_proofDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['payment_proof'], meta: { name: 'payment_proof' } }
    /**
     * Find zero or one Payment_proof that matches the filter.
     * @param {payment_proofFindUniqueArgs} args - Arguments to find a Payment_proof
     * @example
     * // Get one Payment_proof
     * const payment_proof = await prisma.payment_proof.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends payment_proofFindUniqueArgs>(args: SelectSubset<T, payment_proofFindUniqueArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Payment_proof that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {payment_proofFindUniqueOrThrowArgs} args - Arguments to find a Payment_proof
     * @example
     * // Get one Payment_proof
     * const payment_proof = await prisma.payment_proof.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends payment_proofFindUniqueOrThrowArgs>(args: SelectSubset<T, payment_proofFindUniqueOrThrowArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment_proof that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_proofFindFirstArgs} args - Arguments to find a Payment_proof
     * @example
     * // Get one Payment_proof
     * const payment_proof = await prisma.payment_proof.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends payment_proofFindFirstArgs>(args?: SelectSubset<T, payment_proofFindFirstArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment_proof that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_proofFindFirstOrThrowArgs} args - Arguments to find a Payment_proof
     * @example
     * // Get one Payment_proof
     * const payment_proof = await prisma.payment_proof.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends payment_proofFindFirstOrThrowArgs>(args?: SelectSubset<T, payment_proofFindFirstOrThrowArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Payment_proofs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_proofFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payment_proofs
     * const payment_proofs = await prisma.payment_proof.findMany()
     * 
     * // Get first 10 Payment_proofs
     * const payment_proofs = await prisma.payment_proof.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const payment_proofWithIdOnly = await prisma.payment_proof.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends payment_proofFindManyArgs>(args?: SelectSubset<T, payment_proofFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Payment_proof.
     * @param {payment_proofCreateArgs} args - Arguments to create a Payment_proof.
     * @example
     * // Create one Payment_proof
     * const Payment_proof = await prisma.payment_proof.create({
     *   data: {
     *     // ... data to create a Payment_proof
     *   }
     * })
     * 
     */
    create<T extends payment_proofCreateArgs>(args: SelectSubset<T, payment_proofCreateArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Payment_proofs.
     * @param {payment_proofCreateManyArgs} args - Arguments to create many Payment_proofs.
     * @example
     * // Create many Payment_proofs
     * const payment_proof = await prisma.payment_proof.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends payment_proofCreateManyArgs>(args?: SelectSubset<T, payment_proofCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payment_proofs and returns the data saved in the database.
     * @param {payment_proofCreateManyAndReturnArgs} args - Arguments to create many Payment_proofs.
     * @example
     * // Create many Payment_proofs
     * const payment_proof = await prisma.payment_proof.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payment_proofs and only return the `id`
     * const payment_proofWithIdOnly = await prisma.payment_proof.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends payment_proofCreateManyAndReturnArgs>(args?: SelectSubset<T, payment_proofCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Payment_proof.
     * @param {payment_proofDeleteArgs} args - Arguments to delete one Payment_proof.
     * @example
     * // Delete one Payment_proof
     * const Payment_proof = await prisma.payment_proof.delete({
     *   where: {
     *     // ... filter to delete one Payment_proof
     *   }
     * })
     * 
     */
    delete<T extends payment_proofDeleteArgs>(args: SelectSubset<T, payment_proofDeleteArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Payment_proof.
     * @param {payment_proofUpdateArgs} args - Arguments to update one Payment_proof.
     * @example
     * // Update one Payment_proof
     * const payment_proof = await prisma.payment_proof.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends payment_proofUpdateArgs>(args: SelectSubset<T, payment_proofUpdateArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Payment_proofs.
     * @param {payment_proofDeleteManyArgs} args - Arguments to filter Payment_proofs to delete.
     * @example
     * // Delete a few Payment_proofs
     * const { count } = await prisma.payment_proof.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends payment_proofDeleteManyArgs>(args?: SelectSubset<T, payment_proofDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payment_proofs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_proofUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payment_proofs
     * const payment_proof = await prisma.payment_proof.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends payment_proofUpdateManyArgs>(args: SelectSubset<T, payment_proofUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payment_proofs and returns the data updated in the database.
     * @param {payment_proofUpdateManyAndReturnArgs} args - Arguments to update many Payment_proofs.
     * @example
     * // Update many Payment_proofs
     * const payment_proof = await prisma.payment_proof.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Payment_proofs and only return the `id`
     * const payment_proofWithIdOnly = await prisma.payment_proof.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends payment_proofUpdateManyAndReturnArgs>(args: SelectSubset<T, payment_proofUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Payment_proof.
     * @param {payment_proofUpsertArgs} args - Arguments to update or create a Payment_proof.
     * @example
     * // Update or create a Payment_proof
     * const payment_proof = await prisma.payment_proof.upsert({
     *   create: {
     *     // ... data to create a Payment_proof
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment_proof we want to update
     *   }
     * })
     */
    upsert<T extends payment_proofUpsertArgs>(args: SelectSubset<T, payment_proofUpsertArgs<ExtArgs>>): Prisma__payment_proofClient<$Result.GetResult<Prisma.$payment_proofPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Payment_proofs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_proofCountArgs} args - Arguments to filter Payment_proofs to count.
     * @example
     * // Count the number of Payment_proofs
     * const count = await prisma.payment_proof.count({
     *   where: {
     *     // ... the filter for the Payment_proofs we want to count
     *   }
     * })
    **/
    count<T extends payment_proofCountArgs>(
      args?: Subset<T, payment_proofCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Payment_proofCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment_proof.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Payment_proofAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Payment_proofAggregateArgs>(args: Subset<T, Payment_proofAggregateArgs>): Prisma.PrismaPromise<GetPayment_proofAggregateType<T>>

    /**
     * Group by Payment_proof.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_proofGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends payment_proofGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: payment_proofGroupByArgs['orderBy'] }
        : { orderBy?: payment_proofGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, payment_proofGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayment_proofGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the payment_proof model
   */
  readonly fields: payment_proofFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for payment_proof.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__payment_proofClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends payment_proof$invoiceArgs<ExtArgs> = {}>(args?: Subset<T, payment_proof$invoiceArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    spp_bill<T extends payment_proof$spp_billArgs<ExtArgs> = {}>(args?: Subset<T, payment_proof$spp_billArgs<ExtArgs>>): Prisma__spp_billsClient<$Result.GetResult<Prisma.$spp_billsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the payment_proof model
   */
  interface payment_proofFieldRefs {
    readonly id: FieldRef<"payment_proof", 'String'>
    readonly invoice_id: FieldRef<"payment_proof", 'String'>
    readonly spp_bill_id: FieldRef<"payment_proof", 'String'>
    readonly payment_date: FieldRef<"payment_proof", 'DateTime'>
    readonly payment_method: FieldRef<"payment_proof", 'PaymentMethod'>
    readonly payment_proof: FieldRef<"payment_proof", 'String'>
    readonly payment_info: FieldRef<"payment_proof", 'Json'>
    readonly created_at: FieldRef<"payment_proof", 'DateTime'>
    readonly created_by: FieldRef<"payment_proof", 'String'>
  }
    

  // Custom InputTypes
  /**
   * payment_proof findUnique
   */
  export type payment_proofFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * Filter, which payment_proof to fetch.
     */
    where: payment_proofWhereUniqueInput
  }

  /**
   * payment_proof findUniqueOrThrow
   */
  export type payment_proofFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * Filter, which payment_proof to fetch.
     */
    where: payment_proofWhereUniqueInput
  }

  /**
   * payment_proof findFirst
   */
  export type payment_proofFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * Filter, which payment_proof to fetch.
     */
    where?: payment_proofWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_proofs to fetch.
     */
    orderBy?: payment_proofOrderByWithRelationInput | payment_proofOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for payment_proofs.
     */
    cursor?: payment_proofWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_proofs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_proofs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of payment_proofs.
     */
    distinct?: Payment_proofScalarFieldEnum | Payment_proofScalarFieldEnum[]
  }

  /**
   * payment_proof findFirstOrThrow
   */
  export type payment_proofFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * Filter, which payment_proof to fetch.
     */
    where?: payment_proofWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_proofs to fetch.
     */
    orderBy?: payment_proofOrderByWithRelationInput | payment_proofOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for payment_proofs.
     */
    cursor?: payment_proofWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_proofs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_proofs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of payment_proofs.
     */
    distinct?: Payment_proofScalarFieldEnum | Payment_proofScalarFieldEnum[]
  }

  /**
   * payment_proof findMany
   */
  export type payment_proofFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * Filter, which payment_proofs to fetch.
     */
    where?: payment_proofWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_proofs to fetch.
     */
    orderBy?: payment_proofOrderByWithRelationInput | payment_proofOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing payment_proofs.
     */
    cursor?: payment_proofWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_proofs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_proofs.
     */
    skip?: number
    distinct?: Payment_proofScalarFieldEnum | Payment_proofScalarFieldEnum[]
  }

  /**
   * payment_proof create
   */
  export type payment_proofCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * The data needed to create a payment_proof.
     */
    data: XOR<payment_proofCreateInput, payment_proofUncheckedCreateInput>
  }

  /**
   * payment_proof createMany
   */
  export type payment_proofCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many payment_proofs.
     */
    data: payment_proofCreateManyInput | payment_proofCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * payment_proof createManyAndReturn
   */
  export type payment_proofCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * The data used to create many payment_proofs.
     */
    data: payment_proofCreateManyInput | payment_proofCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * payment_proof update
   */
  export type payment_proofUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * The data needed to update a payment_proof.
     */
    data: XOR<payment_proofUpdateInput, payment_proofUncheckedUpdateInput>
    /**
     * Choose, which payment_proof to update.
     */
    where: payment_proofWhereUniqueInput
  }

  /**
   * payment_proof updateMany
   */
  export type payment_proofUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update payment_proofs.
     */
    data: XOR<payment_proofUpdateManyMutationInput, payment_proofUncheckedUpdateManyInput>
    /**
     * Filter which payment_proofs to update
     */
    where?: payment_proofWhereInput
    /**
     * Limit how many payment_proofs to update.
     */
    limit?: number
  }

  /**
   * payment_proof updateManyAndReturn
   */
  export type payment_proofUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * The data used to update payment_proofs.
     */
    data: XOR<payment_proofUpdateManyMutationInput, payment_proofUncheckedUpdateManyInput>
    /**
     * Filter which payment_proofs to update
     */
    where?: payment_proofWhereInput
    /**
     * Limit how many payment_proofs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * payment_proof upsert
   */
  export type payment_proofUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * The filter to search for the payment_proof to update in case it exists.
     */
    where: payment_proofWhereUniqueInput
    /**
     * In case the payment_proof found by the `where` argument doesn't exist, create a new payment_proof with this data.
     */
    create: XOR<payment_proofCreateInput, payment_proofUncheckedCreateInput>
    /**
     * In case the payment_proof was found with the provided `where` argument, update it with this data.
     */
    update: XOR<payment_proofUpdateInput, payment_proofUncheckedUpdateInput>
  }

  /**
   * payment_proof delete
   */
  export type payment_proofDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
    /**
     * Filter which payment_proof to delete.
     */
    where: payment_proofWhereUniqueInput
  }

  /**
   * payment_proof deleteMany
   */
  export type payment_proofDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which payment_proofs to delete
     */
    where?: payment_proofWhereInput
    /**
     * Limit how many payment_proofs to delete.
     */
    limit?: number
  }

  /**
   * payment_proof.invoice
   */
  export type payment_proof$invoiceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the invoices
     */
    select?: invoicesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the invoices
     */
    omit?: invoicesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: invoicesInclude<ExtArgs> | null
    where?: invoicesWhereInput
  }

  /**
   * payment_proof.spp_bill
   */
  export type payment_proof$spp_billArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the spp_bills
     */
    select?: spp_billsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the spp_bills
     */
    omit?: spp_billsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: spp_billsInclude<ExtArgs> | null
    where?: spp_billsWhereInput
  }

  /**
   * payment_proof without action
   */
  export type payment_proofDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_proof
     */
    select?: payment_proofSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_proof
     */
    omit?: payment_proofOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_proofInclude<ExtArgs> | null
  }


  /**
   * Model payment_histories
   */

  export type AggregatePayment_histories = {
    _count: Payment_historiesCountAggregateOutputType | null
    _avg: Payment_historiesAvgAggregateOutputType | null
    _sum: Payment_historiesSumAggregateOutputType | null
    _min: Payment_historiesMinAggregateOutputType | null
    _max: Payment_historiesMaxAggregateOutputType | null
  }

  export type Payment_historiesAvgAggregateOutputType = {
    id: number | null
  }

  export type Payment_historiesSumAggregateOutputType = {
    id: number | null
  }

  export type Payment_historiesMinAggregateOutputType = {
    id: number | null
    invoice_id: string | null
    created_at: Date | null
    title: string | null
    description: string | null
  }

  export type Payment_historiesMaxAggregateOutputType = {
    id: number | null
    invoice_id: string | null
    created_at: Date | null
    title: string | null
    description: string | null
  }

  export type Payment_historiesCountAggregateOutputType = {
    id: number
    invoice_id: number
    created_at: number
    title: number
    description: number
    _all: number
  }


  export type Payment_historiesAvgAggregateInputType = {
    id?: true
  }

  export type Payment_historiesSumAggregateInputType = {
    id?: true
  }

  export type Payment_historiesMinAggregateInputType = {
    id?: true
    invoice_id?: true
    created_at?: true
    title?: true
    description?: true
  }

  export type Payment_historiesMaxAggregateInputType = {
    id?: true
    invoice_id?: true
    created_at?: true
    title?: true
    description?: true
  }

  export type Payment_historiesCountAggregateInputType = {
    id?: true
    invoice_id?: true
    created_at?: true
    title?: true
    description?: true
    _all?: true
  }

  export type Payment_historiesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which payment_histories to aggregate.
     */
    where?: payment_historiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_histories to fetch.
     */
    orderBy?: payment_historiesOrderByWithRelationInput | payment_historiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: payment_historiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned payment_histories
    **/
    _count?: true | Payment_historiesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Payment_historiesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Payment_historiesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Payment_historiesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Payment_historiesMaxAggregateInputType
  }

  export type GetPayment_historiesAggregateType<T extends Payment_historiesAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment_histories]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment_histories[P]>
      : GetScalarType<T[P], AggregatePayment_histories[P]>
  }




  export type payment_historiesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: payment_historiesWhereInput
    orderBy?: payment_historiesOrderByWithAggregationInput | payment_historiesOrderByWithAggregationInput[]
    by: Payment_historiesScalarFieldEnum[] | Payment_historiesScalarFieldEnum
    having?: payment_historiesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Payment_historiesCountAggregateInputType | true
    _avg?: Payment_historiesAvgAggregateInputType
    _sum?: Payment_historiesSumAggregateInputType
    _min?: Payment_historiesMinAggregateInputType
    _max?: Payment_historiesMaxAggregateInputType
  }

  export type Payment_historiesGroupByOutputType = {
    id: number
    invoice_id: string
    created_at: Date
    title: string
    description: string | null
    _count: Payment_historiesCountAggregateOutputType | null
    _avg: Payment_historiesAvgAggregateOutputType | null
    _sum: Payment_historiesSumAggregateOutputType | null
    _min: Payment_historiesMinAggregateOutputType | null
    _max: Payment_historiesMaxAggregateOutputType | null
  }

  type GetPayment_historiesGroupByPayload<T extends payment_historiesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Payment_historiesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Payment_historiesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Payment_historiesGroupByOutputType[P]>
            : GetScalarType<T[P], Payment_historiesGroupByOutputType[P]>
        }
      >
    >


  export type payment_historiesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_id?: boolean
    created_at?: boolean
    title?: boolean
    description?: boolean
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment_histories"]>

  export type payment_historiesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_id?: boolean
    created_at?: boolean
    title?: boolean
    description?: boolean
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment_histories"]>

  export type payment_historiesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invoice_id?: boolean
    created_at?: boolean
    title?: boolean
    description?: boolean
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment_histories"]>

  export type payment_historiesSelectScalar = {
    id?: boolean
    invoice_id?: boolean
    created_at?: boolean
    title?: boolean
    description?: boolean
  }

  export type payment_historiesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invoice_id" | "created_at" | "title" | "description", ExtArgs["result"]["payment_histories"]>
  export type payment_historiesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }
  export type payment_historiesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }
  export type payment_historiesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }

  export type $payment_historiesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "payment_histories"
    objects: {
      invoice: Prisma.$invoicesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      invoice_id: string
      created_at: Date
      title: string
      description: string | null
    }, ExtArgs["result"]["payment_histories"]>
    composites: {}
  }

  type payment_historiesGetPayload<S extends boolean | null | undefined | payment_historiesDefaultArgs> = $Result.GetResult<Prisma.$payment_historiesPayload, S>

  type payment_historiesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<payment_historiesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Payment_historiesCountAggregateInputType | true
    }

  export interface payment_historiesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['payment_histories'], meta: { name: 'payment_histories' } }
    /**
     * Find zero or one Payment_histories that matches the filter.
     * @param {payment_historiesFindUniqueArgs} args - Arguments to find a Payment_histories
     * @example
     * // Get one Payment_histories
     * const payment_histories = await prisma.payment_histories.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends payment_historiesFindUniqueArgs>(args: SelectSubset<T, payment_historiesFindUniqueArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Payment_histories that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {payment_historiesFindUniqueOrThrowArgs} args - Arguments to find a Payment_histories
     * @example
     * // Get one Payment_histories
     * const payment_histories = await prisma.payment_histories.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends payment_historiesFindUniqueOrThrowArgs>(args: SelectSubset<T, payment_historiesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment_histories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_historiesFindFirstArgs} args - Arguments to find a Payment_histories
     * @example
     * // Get one Payment_histories
     * const payment_histories = await prisma.payment_histories.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends payment_historiesFindFirstArgs>(args?: SelectSubset<T, payment_historiesFindFirstArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment_histories that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_historiesFindFirstOrThrowArgs} args - Arguments to find a Payment_histories
     * @example
     * // Get one Payment_histories
     * const payment_histories = await prisma.payment_histories.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends payment_historiesFindFirstOrThrowArgs>(args?: SelectSubset<T, payment_historiesFindFirstOrThrowArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Payment_histories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_historiesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payment_histories
     * const payment_histories = await prisma.payment_histories.findMany()
     * 
     * // Get first 10 Payment_histories
     * const payment_histories = await prisma.payment_histories.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const payment_historiesWithIdOnly = await prisma.payment_histories.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends payment_historiesFindManyArgs>(args?: SelectSubset<T, payment_historiesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Payment_histories.
     * @param {payment_historiesCreateArgs} args - Arguments to create a Payment_histories.
     * @example
     * // Create one Payment_histories
     * const Payment_histories = await prisma.payment_histories.create({
     *   data: {
     *     // ... data to create a Payment_histories
     *   }
     * })
     * 
     */
    create<T extends payment_historiesCreateArgs>(args: SelectSubset<T, payment_historiesCreateArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Payment_histories.
     * @param {payment_historiesCreateManyArgs} args - Arguments to create many Payment_histories.
     * @example
     * // Create many Payment_histories
     * const payment_histories = await prisma.payment_histories.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends payment_historiesCreateManyArgs>(args?: SelectSubset<T, payment_historiesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payment_histories and returns the data saved in the database.
     * @param {payment_historiesCreateManyAndReturnArgs} args - Arguments to create many Payment_histories.
     * @example
     * // Create many Payment_histories
     * const payment_histories = await prisma.payment_histories.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payment_histories and only return the `id`
     * const payment_historiesWithIdOnly = await prisma.payment_histories.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends payment_historiesCreateManyAndReturnArgs>(args?: SelectSubset<T, payment_historiesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Payment_histories.
     * @param {payment_historiesDeleteArgs} args - Arguments to delete one Payment_histories.
     * @example
     * // Delete one Payment_histories
     * const Payment_histories = await prisma.payment_histories.delete({
     *   where: {
     *     // ... filter to delete one Payment_histories
     *   }
     * })
     * 
     */
    delete<T extends payment_historiesDeleteArgs>(args: SelectSubset<T, payment_historiesDeleteArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Payment_histories.
     * @param {payment_historiesUpdateArgs} args - Arguments to update one Payment_histories.
     * @example
     * // Update one Payment_histories
     * const payment_histories = await prisma.payment_histories.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends payment_historiesUpdateArgs>(args: SelectSubset<T, payment_historiesUpdateArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Payment_histories.
     * @param {payment_historiesDeleteManyArgs} args - Arguments to filter Payment_histories to delete.
     * @example
     * // Delete a few Payment_histories
     * const { count } = await prisma.payment_histories.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends payment_historiesDeleteManyArgs>(args?: SelectSubset<T, payment_historiesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payment_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_historiesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payment_histories
     * const payment_histories = await prisma.payment_histories.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends payment_historiesUpdateManyArgs>(args: SelectSubset<T, payment_historiesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payment_histories and returns the data updated in the database.
     * @param {payment_historiesUpdateManyAndReturnArgs} args - Arguments to update many Payment_histories.
     * @example
     * // Update many Payment_histories
     * const payment_histories = await prisma.payment_histories.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Payment_histories and only return the `id`
     * const payment_historiesWithIdOnly = await prisma.payment_histories.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends payment_historiesUpdateManyAndReturnArgs>(args: SelectSubset<T, payment_historiesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Payment_histories.
     * @param {payment_historiesUpsertArgs} args - Arguments to update or create a Payment_histories.
     * @example
     * // Update or create a Payment_histories
     * const payment_histories = await prisma.payment_histories.upsert({
     *   create: {
     *     // ... data to create a Payment_histories
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment_histories we want to update
     *   }
     * })
     */
    upsert<T extends payment_historiesUpsertArgs>(args: SelectSubset<T, payment_historiesUpsertArgs<ExtArgs>>): Prisma__payment_historiesClient<$Result.GetResult<Prisma.$payment_historiesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Payment_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_historiesCountArgs} args - Arguments to filter Payment_histories to count.
     * @example
     * // Count the number of Payment_histories
     * const count = await prisma.payment_histories.count({
     *   where: {
     *     // ... the filter for the Payment_histories we want to count
     *   }
     * })
    **/
    count<T extends payment_historiesCountArgs>(
      args?: Subset<T, payment_historiesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Payment_historiesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Payment_historiesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Payment_historiesAggregateArgs>(args: Subset<T, Payment_historiesAggregateArgs>): Prisma.PrismaPromise<GetPayment_historiesAggregateType<T>>

    /**
     * Group by Payment_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {payment_historiesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends payment_historiesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: payment_historiesGroupByArgs['orderBy'] }
        : { orderBy?: payment_historiesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, payment_historiesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayment_historiesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the payment_histories model
   */
  readonly fields: payment_historiesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for payment_histories.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__payment_historiesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends invoicesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, invoicesDefaultArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the payment_histories model
   */
  interface payment_historiesFieldRefs {
    readonly id: FieldRef<"payment_histories", 'Int'>
    readonly invoice_id: FieldRef<"payment_histories", 'String'>
    readonly created_at: FieldRef<"payment_histories", 'DateTime'>
    readonly title: FieldRef<"payment_histories", 'String'>
    readonly description: FieldRef<"payment_histories", 'String'>
  }
    

  // Custom InputTypes
  /**
   * payment_histories findUnique
   */
  export type payment_historiesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * Filter, which payment_histories to fetch.
     */
    where: payment_historiesWhereUniqueInput
  }

  /**
   * payment_histories findUniqueOrThrow
   */
  export type payment_historiesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * Filter, which payment_histories to fetch.
     */
    where: payment_historiesWhereUniqueInput
  }

  /**
   * payment_histories findFirst
   */
  export type payment_historiesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * Filter, which payment_histories to fetch.
     */
    where?: payment_historiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_histories to fetch.
     */
    orderBy?: payment_historiesOrderByWithRelationInput | payment_historiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for payment_histories.
     */
    cursor?: payment_historiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of payment_histories.
     */
    distinct?: Payment_historiesScalarFieldEnum | Payment_historiesScalarFieldEnum[]
  }

  /**
   * payment_histories findFirstOrThrow
   */
  export type payment_historiesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * Filter, which payment_histories to fetch.
     */
    where?: payment_historiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_histories to fetch.
     */
    orderBy?: payment_historiesOrderByWithRelationInput | payment_historiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for payment_histories.
     */
    cursor?: payment_historiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of payment_histories.
     */
    distinct?: Payment_historiesScalarFieldEnum | Payment_historiesScalarFieldEnum[]
  }

  /**
   * payment_histories findMany
   */
  export type payment_historiesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * Filter, which payment_histories to fetch.
     */
    where?: payment_historiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of payment_histories to fetch.
     */
    orderBy?: payment_historiesOrderByWithRelationInput | payment_historiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing payment_histories.
     */
    cursor?: payment_historiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` payment_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` payment_histories.
     */
    skip?: number
    distinct?: Payment_historiesScalarFieldEnum | Payment_historiesScalarFieldEnum[]
  }

  /**
   * payment_histories create
   */
  export type payment_historiesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * The data needed to create a payment_histories.
     */
    data: XOR<payment_historiesCreateInput, payment_historiesUncheckedCreateInput>
  }

  /**
   * payment_histories createMany
   */
  export type payment_historiesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many payment_histories.
     */
    data: payment_historiesCreateManyInput | payment_historiesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * payment_histories createManyAndReturn
   */
  export type payment_historiesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * The data used to create many payment_histories.
     */
    data: payment_historiesCreateManyInput | payment_historiesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * payment_histories update
   */
  export type payment_historiesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * The data needed to update a payment_histories.
     */
    data: XOR<payment_historiesUpdateInput, payment_historiesUncheckedUpdateInput>
    /**
     * Choose, which payment_histories to update.
     */
    where: payment_historiesWhereUniqueInput
  }

  /**
   * payment_histories updateMany
   */
  export type payment_historiesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update payment_histories.
     */
    data: XOR<payment_historiesUpdateManyMutationInput, payment_historiesUncheckedUpdateManyInput>
    /**
     * Filter which payment_histories to update
     */
    where?: payment_historiesWhereInput
    /**
     * Limit how many payment_histories to update.
     */
    limit?: number
  }

  /**
   * payment_histories updateManyAndReturn
   */
  export type payment_historiesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * The data used to update payment_histories.
     */
    data: XOR<payment_historiesUpdateManyMutationInput, payment_historiesUncheckedUpdateManyInput>
    /**
     * Filter which payment_histories to update
     */
    where?: payment_historiesWhereInput
    /**
     * Limit how many payment_histories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * payment_histories upsert
   */
  export type payment_historiesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * The filter to search for the payment_histories to update in case it exists.
     */
    where: payment_historiesWhereUniqueInput
    /**
     * In case the payment_histories found by the `where` argument doesn't exist, create a new payment_histories with this data.
     */
    create: XOR<payment_historiesCreateInput, payment_historiesUncheckedCreateInput>
    /**
     * In case the payment_histories was found with the provided `where` argument, update it with this data.
     */
    update: XOR<payment_historiesUpdateInput, payment_historiesUncheckedUpdateInput>
  }

  /**
   * payment_histories delete
   */
  export type payment_historiesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
    /**
     * Filter which payment_histories to delete.
     */
    where: payment_historiesWhereUniqueInput
  }

  /**
   * payment_histories deleteMany
   */
  export type payment_historiesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which payment_histories to delete
     */
    where?: payment_historiesWhereInput
    /**
     * Limit how many payment_histories to delete.
     */
    limit?: number
  }

  /**
   * payment_histories without action
   */
  export type payment_historiesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the payment_histories
     */
    select?: payment_historiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the payment_histories
     */
    omit?: payment_historiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: payment_historiesInclude<ExtArgs> | null
  }


  /**
   * Model virtual_account
   */

  export type AggregateVirtual_account = {
    _count: Virtual_accountCountAggregateOutputType | null
    _avg: Virtual_accountAvgAggregateOutputType | null
    _sum: Virtual_accountSumAggregateOutputType | null
    _min: Virtual_accountMinAggregateOutputType | null
    _max: Virtual_accountMaxAggregateOutputType | null
  }

  export type Virtual_accountAvgAggregateOutputType = {
    id: number | null
  }

  export type Virtual_accountSumAggregateOutputType = {
    id: number | null
  }

  export type Virtual_accountMinAggregateOutputType = {
    id: number | null
    order_id: string | null
    billing_type: string | null
    client_id: string | null
    customer_name: string | null
    customer_phone: string | null
    customer_email: string | null
    description: string | null
    trx_amount: string | null
    trx_id: string | null
    type: string | null
    va_number: string | null
    datetime_expired: Date | null
    payment_amount: string | null
    student_id: string | null
    status: string | null
    references_number: string | null
    datetime_payment: Date | null
    created_at: Date | null
  }

  export type Virtual_accountMaxAggregateOutputType = {
    id: number | null
    order_id: string | null
    billing_type: string | null
    client_id: string | null
    customer_name: string | null
    customer_phone: string | null
    customer_email: string | null
    description: string | null
    trx_amount: string | null
    trx_id: string | null
    type: string | null
    va_number: string | null
    datetime_expired: Date | null
    payment_amount: string | null
    student_id: string | null
    status: string | null
    references_number: string | null
    datetime_payment: Date | null
    created_at: Date | null
  }

  export type Virtual_accountCountAggregateOutputType = {
    id: number
    order_id: number
    billing_type: number
    client_id: number
    customer_name: number
    customer_phone: number
    customer_email: number
    description: number
    trx_amount: number
    trx_id: number
    type: number
    va_number: number
    datetime_expired: number
    payment_amount: number
    student_id: number
    status: number
    references_number: number
    datetime_payment: number
    created_at: number
    _all: number
  }


  export type Virtual_accountAvgAggregateInputType = {
    id?: true
  }

  export type Virtual_accountSumAggregateInputType = {
    id?: true
  }

  export type Virtual_accountMinAggregateInputType = {
    id?: true
    order_id?: true
    billing_type?: true
    client_id?: true
    customer_name?: true
    customer_phone?: true
    customer_email?: true
    description?: true
    trx_amount?: true
    trx_id?: true
    type?: true
    va_number?: true
    datetime_expired?: true
    payment_amount?: true
    student_id?: true
    status?: true
    references_number?: true
    datetime_payment?: true
    created_at?: true
  }

  export type Virtual_accountMaxAggregateInputType = {
    id?: true
    order_id?: true
    billing_type?: true
    client_id?: true
    customer_name?: true
    customer_phone?: true
    customer_email?: true
    description?: true
    trx_amount?: true
    trx_id?: true
    type?: true
    va_number?: true
    datetime_expired?: true
    payment_amount?: true
    student_id?: true
    status?: true
    references_number?: true
    datetime_payment?: true
    created_at?: true
  }

  export type Virtual_accountCountAggregateInputType = {
    id?: true
    order_id?: true
    billing_type?: true
    client_id?: true
    customer_name?: true
    customer_phone?: true
    customer_email?: true
    description?: true
    trx_amount?: true
    trx_id?: true
    type?: true
    va_number?: true
    datetime_expired?: true
    payment_amount?: true
    student_id?: true
    status?: true
    references_number?: true
    datetime_payment?: true
    created_at?: true
    _all?: true
  }

  export type Virtual_accountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which virtual_account to aggregate.
     */
    where?: virtual_accountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of virtual_accounts to fetch.
     */
    orderBy?: virtual_accountOrderByWithRelationInput | virtual_accountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: virtual_accountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` virtual_accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` virtual_accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned virtual_accounts
    **/
    _count?: true | Virtual_accountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Virtual_accountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Virtual_accountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Virtual_accountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Virtual_accountMaxAggregateInputType
  }

  export type GetVirtual_accountAggregateType<T extends Virtual_accountAggregateArgs> = {
        [P in keyof T & keyof AggregateVirtual_account]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVirtual_account[P]>
      : GetScalarType<T[P], AggregateVirtual_account[P]>
  }




  export type virtual_accountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: virtual_accountWhereInput
    orderBy?: virtual_accountOrderByWithAggregationInput | virtual_accountOrderByWithAggregationInput[]
    by: Virtual_accountScalarFieldEnum[] | Virtual_accountScalarFieldEnum
    having?: virtual_accountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Virtual_accountCountAggregateInputType | true
    _avg?: Virtual_accountAvgAggregateInputType
    _sum?: Virtual_accountSumAggregateInputType
    _min?: Virtual_accountMinAggregateInputType
    _max?: Virtual_accountMaxAggregateInputType
  }

  export type Virtual_accountGroupByOutputType = {
    id: number
    order_id: string
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date
    payment_amount: string | null
    student_id: string
    status: string
    references_number: string | null
    datetime_payment: Date | null
    created_at: Date
    _count: Virtual_accountCountAggregateOutputType | null
    _avg: Virtual_accountAvgAggregateOutputType | null
    _sum: Virtual_accountSumAggregateOutputType | null
    _min: Virtual_accountMinAggregateOutputType | null
    _max: Virtual_accountMaxAggregateOutputType | null
  }

  type GetVirtual_accountGroupByPayload<T extends virtual_accountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Virtual_accountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Virtual_accountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Virtual_accountGroupByOutputType[P]>
            : GetScalarType<T[P], Virtual_accountGroupByOutputType[P]>
        }
      >
    >


  export type virtual_accountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    billing_type?: boolean
    client_id?: boolean
    customer_name?: boolean
    customer_phone?: boolean
    customer_email?: boolean
    description?: boolean
    trx_amount?: boolean
    trx_id?: boolean
    type?: boolean
    va_number?: boolean
    datetime_expired?: boolean
    payment_amount?: boolean
    student_id?: boolean
    status?: boolean
    references_number?: boolean
    datetime_payment?: boolean
    created_at?: boolean
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["virtual_account"]>

  export type virtual_accountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    billing_type?: boolean
    client_id?: boolean
    customer_name?: boolean
    customer_phone?: boolean
    customer_email?: boolean
    description?: boolean
    trx_amount?: boolean
    trx_id?: boolean
    type?: boolean
    va_number?: boolean
    datetime_expired?: boolean
    payment_amount?: boolean
    student_id?: boolean
    status?: boolean
    references_number?: boolean
    datetime_payment?: boolean
    created_at?: boolean
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["virtual_account"]>

  export type virtual_accountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    billing_type?: boolean
    client_id?: boolean
    customer_name?: boolean
    customer_phone?: boolean
    customer_email?: boolean
    description?: boolean
    trx_amount?: boolean
    trx_id?: boolean
    type?: boolean
    va_number?: boolean
    datetime_expired?: boolean
    payment_amount?: boolean
    student_id?: boolean
    status?: boolean
    references_number?: boolean
    datetime_payment?: boolean
    created_at?: boolean
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["virtual_account"]>

  export type virtual_accountSelectScalar = {
    id?: boolean
    order_id?: boolean
    billing_type?: boolean
    client_id?: boolean
    customer_name?: boolean
    customer_phone?: boolean
    customer_email?: boolean
    description?: boolean
    trx_amount?: boolean
    trx_id?: boolean
    type?: boolean
    va_number?: boolean
    datetime_expired?: boolean
    payment_amount?: boolean
    student_id?: boolean
    status?: boolean
    references_number?: boolean
    datetime_payment?: boolean
    created_at?: boolean
  }

  export type virtual_accountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "order_id" | "billing_type" | "client_id" | "customer_name" | "customer_phone" | "customer_email" | "description" | "trx_amount" | "trx_id" | "type" | "va_number" | "datetime_expired" | "payment_amount" | "student_id" | "status" | "references_number" | "datetime_payment" | "created_at", ExtArgs["result"]["virtual_account"]>
  export type virtual_accountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }
  export type virtual_accountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }
  export type virtual_accountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    invoice?: boolean | invoicesDefaultArgs<ExtArgs>
  }

  export type $virtual_accountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "virtual_account"
    objects: {
      invoice: Prisma.$invoicesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      order_id: string
      billing_type: string
      client_id: string
      customer_name: string
      customer_phone: string
      customer_email: string
      description: string
      trx_amount: string
      trx_id: string
      type: string
      va_number: string
      datetime_expired: Date
      payment_amount: string | null
      student_id: string
      status: string
      references_number: string | null
      datetime_payment: Date | null
      created_at: Date
    }, ExtArgs["result"]["virtual_account"]>
    composites: {}
  }

  type virtual_accountGetPayload<S extends boolean | null | undefined | virtual_accountDefaultArgs> = $Result.GetResult<Prisma.$virtual_accountPayload, S>

  type virtual_accountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<virtual_accountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Virtual_accountCountAggregateInputType | true
    }

  export interface virtual_accountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['virtual_account'], meta: { name: 'virtual_account' } }
    /**
     * Find zero or one Virtual_account that matches the filter.
     * @param {virtual_accountFindUniqueArgs} args - Arguments to find a Virtual_account
     * @example
     * // Get one Virtual_account
     * const virtual_account = await prisma.virtual_account.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends virtual_accountFindUniqueArgs>(args: SelectSubset<T, virtual_accountFindUniqueArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Virtual_account that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {virtual_accountFindUniqueOrThrowArgs} args - Arguments to find a Virtual_account
     * @example
     * // Get one Virtual_account
     * const virtual_account = await prisma.virtual_account.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends virtual_accountFindUniqueOrThrowArgs>(args: SelectSubset<T, virtual_accountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Virtual_account that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {virtual_accountFindFirstArgs} args - Arguments to find a Virtual_account
     * @example
     * // Get one Virtual_account
     * const virtual_account = await prisma.virtual_account.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends virtual_accountFindFirstArgs>(args?: SelectSubset<T, virtual_accountFindFirstArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Virtual_account that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {virtual_accountFindFirstOrThrowArgs} args - Arguments to find a Virtual_account
     * @example
     * // Get one Virtual_account
     * const virtual_account = await prisma.virtual_account.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends virtual_accountFindFirstOrThrowArgs>(args?: SelectSubset<T, virtual_accountFindFirstOrThrowArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Virtual_accounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {virtual_accountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Virtual_accounts
     * const virtual_accounts = await prisma.virtual_account.findMany()
     * 
     * // Get first 10 Virtual_accounts
     * const virtual_accounts = await prisma.virtual_account.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const virtual_accountWithIdOnly = await prisma.virtual_account.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends virtual_accountFindManyArgs>(args?: SelectSubset<T, virtual_accountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Virtual_account.
     * @param {virtual_accountCreateArgs} args - Arguments to create a Virtual_account.
     * @example
     * // Create one Virtual_account
     * const Virtual_account = await prisma.virtual_account.create({
     *   data: {
     *     // ... data to create a Virtual_account
     *   }
     * })
     * 
     */
    create<T extends virtual_accountCreateArgs>(args: SelectSubset<T, virtual_accountCreateArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Virtual_accounts.
     * @param {virtual_accountCreateManyArgs} args - Arguments to create many Virtual_accounts.
     * @example
     * // Create many Virtual_accounts
     * const virtual_account = await prisma.virtual_account.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends virtual_accountCreateManyArgs>(args?: SelectSubset<T, virtual_accountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Virtual_accounts and returns the data saved in the database.
     * @param {virtual_accountCreateManyAndReturnArgs} args - Arguments to create many Virtual_accounts.
     * @example
     * // Create many Virtual_accounts
     * const virtual_account = await prisma.virtual_account.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Virtual_accounts and only return the `id`
     * const virtual_accountWithIdOnly = await prisma.virtual_account.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends virtual_accountCreateManyAndReturnArgs>(args?: SelectSubset<T, virtual_accountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Virtual_account.
     * @param {virtual_accountDeleteArgs} args - Arguments to delete one Virtual_account.
     * @example
     * // Delete one Virtual_account
     * const Virtual_account = await prisma.virtual_account.delete({
     *   where: {
     *     // ... filter to delete one Virtual_account
     *   }
     * })
     * 
     */
    delete<T extends virtual_accountDeleteArgs>(args: SelectSubset<T, virtual_accountDeleteArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Virtual_account.
     * @param {virtual_accountUpdateArgs} args - Arguments to update one Virtual_account.
     * @example
     * // Update one Virtual_account
     * const virtual_account = await prisma.virtual_account.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends virtual_accountUpdateArgs>(args: SelectSubset<T, virtual_accountUpdateArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Virtual_accounts.
     * @param {virtual_accountDeleteManyArgs} args - Arguments to filter Virtual_accounts to delete.
     * @example
     * // Delete a few Virtual_accounts
     * const { count } = await prisma.virtual_account.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends virtual_accountDeleteManyArgs>(args?: SelectSubset<T, virtual_accountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Virtual_accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {virtual_accountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Virtual_accounts
     * const virtual_account = await prisma.virtual_account.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends virtual_accountUpdateManyArgs>(args: SelectSubset<T, virtual_accountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Virtual_accounts and returns the data updated in the database.
     * @param {virtual_accountUpdateManyAndReturnArgs} args - Arguments to update many Virtual_accounts.
     * @example
     * // Update many Virtual_accounts
     * const virtual_account = await prisma.virtual_account.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Virtual_accounts and only return the `id`
     * const virtual_accountWithIdOnly = await prisma.virtual_account.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends virtual_accountUpdateManyAndReturnArgs>(args: SelectSubset<T, virtual_accountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Virtual_account.
     * @param {virtual_accountUpsertArgs} args - Arguments to update or create a Virtual_account.
     * @example
     * // Update or create a Virtual_account
     * const virtual_account = await prisma.virtual_account.upsert({
     *   create: {
     *     // ... data to create a Virtual_account
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Virtual_account we want to update
     *   }
     * })
     */
    upsert<T extends virtual_accountUpsertArgs>(args: SelectSubset<T, virtual_accountUpsertArgs<ExtArgs>>): Prisma__virtual_accountClient<$Result.GetResult<Prisma.$virtual_accountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Virtual_accounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {virtual_accountCountArgs} args - Arguments to filter Virtual_accounts to count.
     * @example
     * // Count the number of Virtual_accounts
     * const count = await prisma.virtual_account.count({
     *   where: {
     *     // ... the filter for the Virtual_accounts we want to count
     *   }
     * })
    **/
    count<T extends virtual_accountCountArgs>(
      args?: Subset<T, virtual_accountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Virtual_accountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Virtual_account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Virtual_accountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Virtual_accountAggregateArgs>(args: Subset<T, Virtual_accountAggregateArgs>): Prisma.PrismaPromise<GetVirtual_accountAggregateType<T>>

    /**
     * Group by Virtual_account.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {virtual_accountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends virtual_accountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: virtual_accountGroupByArgs['orderBy'] }
        : { orderBy?: virtual_accountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, virtual_accountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVirtual_accountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the virtual_account model
   */
  readonly fields: virtual_accountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for virtual_account.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__virtual_accountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    invoice<T extends invoicesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, invoicesDefaultArgs<ExtArgs>>): Prisma__invoicesClient<$Result.GetResult<Prisma.$invoicesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the virtual_account model
   */
  interface virtual_accountFieldRefs {
    readonly id: FieldRef<"virtual_account", 'Int'>
    readonly order_id: FieldRef<"virtual_account", 'String'>
    readonly billing_type: FieldRef<"virtual_account", 'String'>
    readonly client_id: FieldRef<"virtual_account", 'String'>
    readonly customer_name: FieldRef<"virtual_account", 'String'>
    readonly customer_phone: FieldRef<"virtual_account", 'String'>
    readonly customer_email: FieldRef<"virtual_account", 'String'>
    readonly description: FieldRef<"virtual_account", 'String'>
    readonly trx_amount: FieldRef<"virtual_account", 'String'>
    readonly trx_id: FieldRef<"virtual_account", 'String'>
    readonly type: FieldRef<"virtual_account", 'String'>
    readonly va_number: FieldRef<"virtual_account", 'String'>
    readonly datetime_expired: FieldRef<"virtual_account", 'DateTime'>
    readonly payment_amount: FieldRef<"virtual_account", 'String'>
    readonly student_id: FieldRef<"virtual_account", 'String'>
    readonly status: FieldRef<"virtual_account", 'String'>
    readonly references_number: FieldRef<"virtual_account", 'String'>
    readonly datetime_payment: FieldRef<"virtual_account", 'DateTime'>
    readonly created_at: FieldRef<"virtual_account", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * virtual_account findUnique
   */
  export type virtual_accountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * Filter, which virtual_account to fetch.
     */
    where: virtual_accountWhereUniqueInput
  }

  /**
   * virtual_account findUniqueOrThrow
   */
  export type virtual_accountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * Filter, which virtual_account to fetch.
     */
    where: virtual_accountWhereUniqueInput
  }

  /**
   * virtual_account findFirst
   */
  export type virtual_accountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * Filter, which virtual_account to fetch.
     */
    where?: virtual_accountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of virtual_accounts to fetch.
     */
    orderBy?: virtual_accountOrderByWithRelationInput | virtual_accountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for virtual_accounts.
     */
    cursor?: virtual_accountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` virtual_accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` virtual_accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of virtual_accounts.
     */
    distinct?: Virtual_accountScalarFieldEnum | Virtual_accountScalarFieldEnum[]
  }

  /**
   * virtual_account findFirstOrThrow
   */
  export type virtual_accountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * Filter, which virtual_account to fetch.
     */
    where?: virtual_accountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of virtual_accounts to fetch.
     */
    orderBy?: virtual_accountOrderByWithRelationInput | virtual_accountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for virtual_accounts.
     */
    cursor?: virtual_accountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` virtual_accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` virtual_accounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of virtual_accounts.
     */
    distinct?: Virtual_accountScalarFieldEnum | Virtual_accountScalarFieldEnum[]
  }

  /**
   * virtual_account findMany
   */
  export type virtual_accountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * Filter, which virtual_accounts to fetch.
     */
    where?: virtual_accountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of virtual_accounts to fetch.
     */
    orderBy?: virtual_accountOrderByWithRelationInput | virtual_accountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing virtual_accounts.
     */
    cursor?: virtual_accountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` virtual_accounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` virtual_accounts.
     */
    skip?: number
    distinct?: Virtual_accountScalarFieldEnum | Virtual_accountScalarFieldEnum[]
  }

  /**
   * virtual_account create
   */
  export type virtual_accountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * The data needed to create a virtual_account.
     */
    data: XOR<virtual_accountCreateInput, virtual_accountUncheckedCreateInput>
  }

  /**
   * virtual_account createMany
   */
  export type virtual_accountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many virtual_accounts.
     */
    data: virtual_accountCreateManyInput | virtual_accountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * virtual_account createManyAndReturn
   */
  export type virtual_accountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * The data used to create many virtual_accounts.
     */
    data: virtual_accountCreateManyInput | virtual_accountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * virtual_account update
   */
  export type virtual_accountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * The data needed to update a virtual_account.
     */
    data: XOR<virtual_accountUpdateInput, virtual_accountUncheckedUpdateInput>
    /**
     * Choose, which virtual_account to update.
     */
    where: virtual_accountWhereUniqueInput
  }

  /**
   * virtual_account updateMany
   */
  export type virtual_accountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update virtual_accounts.
     */
    data: XOR<virtual_accountUpdateManyMutationInput, virtual_accountUncheckedUpdateManyInput>
    /**
     * Filter which virtual_accounts to update
     */
    where?: virtual_accountWhereInput
    /**
     * Limit how many virtual_accounts to update.
     */
    limit?: number
  }

  /**
   * virtual_account updateManyAndReturn
   */
  export type virtual_accountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * The data used to update virtual_accounts.
     */
    data: XOR<virtual_accountUpdateManyMutationInput, virtual_accountUncheckedUpdateManyInput>
    /**
     * Filter which virtual_accounts to update
     */
    where?: virtual_accountWhereInput
    /**
     * Limit how many virtual_accounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * virtual_account upsert
   */
  export type virtual_accountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * The filter to search for the virtual_account to update in case it exists.
     */
    where: virtual_accountWhereUniqueInput
    /**
     * In case the virtual_account found by the `where` argument doesn't exist, create a new virtual_account with this data.
     */
    create: XOR<virtual_accountCreateInput, virtual_accountUncheckedCreateInput>
    /**
     * In case the virtual_account was found with the provided `where` argument, update it with this data.
     */
    update: XOR<virtual_accountUpdateInput, virtual_accountUncheckedUpdateInput>
  }

  /**
   * virtual_account delete
   */
  export type virtual_accountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
    /**
     * Filter which virtual_account to delete.
     */
    where: virtual_accountWhereUniqueInput
  }

  /**
   * virtual_account deleteMany
   */
  export type virtual_accountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which virtual_accounts to delete
     */
    where?: virtual_accountWhereInput
    /**
     * Limit how many virtual_accounts to delete.
     */
    limit?: number
  }

  /**
   * virtual_account without action
   */
  export type virtual_accountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the virtual_account
     */
    select?: virtual_accountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the virtual_account
     */
    omit?: virtual_accountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: virtual_accountInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const Payment_typesScalarFieldEnum: {
    id: 'id',
    school_id: 'school_id',
    title: 'title',
    description: 'description',
    type: 'type',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    deleted_at: 'deleted_at',
    deleted_by: 'deleted_by'
  };

  export type Payment_typesScalarFieldEnum = (typeof Payment_typesScalarFieldEnum)[keyof typeof Payment_typesScalarFieldEnum]


  export const Spp_feesScalarFieldEnum: {
    id: 'id',
    school_id: 'school_id',
    academic_year: 'academic_year',
    program_study: 'program_study',
    grade: 'grade',
    fee: 'fee',
    status: 'status',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    deleted_at: 'deleted_at',
    deleted_by: 'deleted_by'
  };

  export type Spp_feesScalarFieldEnum = (typeof Spp_feesScalarFieldEnum)[keyof typeof Spp_feesScalarFieldEnum]


  export const Spp_billsScalarFieldEnum: {
    id: 'id',
    student_id: 'student_id',
    spp_fee_id: 'spp_fee_id',
    month: 'month',
    year: 'year',
    amount_due: 'amount_due',
    due_date: 'due_date',
    status: 'status',
    paid_at: 'paid_at',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by'
  };

  export type Spp_billsScalarFieldEnum = (typeof Spp_billsScalarFieldEnum)[keyof typeof Spp_billsScalarFieldEnum]


  export const InvoicesScalarFieldEnum: {
    id: 'id',
    invoice_number: 'invoice_number',
    school_id: 'school_id',
    student_id: 'student_id',
    issue_date: 'issue_date',
    due_date: 'due_date',
    status: 'status',
    paid_at: 'paid_at',
    transaction_ref: 'transaction_ref',
    total_amount: 'total_amount',
    payment_type_id: 'payment_type_id',
    description: 'description',
    created_at: 'created_at',
    created_by: 'created_by',
    updated_at: 'updated_at',
    updated_by: 'updated_by',
    deleted_at: 'deleted_at',
    deleted_by: 'deleted_by'
  };

  export type InvoicesScalarFieldEnum = (typeof InvoicesScalarFieldEnum)[keyof typeof InvoicesScalarFieldEnum]


  export const Payment_proofScalarFieldEnum: {
    id: 'id',
    invoice_id: 'invoice_id',
    spp_bill_id: 'spp_bill_id',
    payment_date: 'payment_date',
    payment_method: 'payment_method',
    payment_proof: 'payment_proof',
    payment_info: 'payment_info',
    created_at: 'created_at',
    created_by: 'created_by'
  };

  export type Payment_proofScalarFieldEnum = (typeof Payment_proofScalarFieldEnum)[keyof typeof Payment_proofScalarFieldEnum]


  export const Payment_historiesScalarFieldEnum: {
    id: 'id',
    invoice_id: 'invoice_id',
    created_at: 'created_at',
    title: 'title',
    description: 'description'
  };

  export type Payment_historiesScalarFieldEnum = (typeof Payment_historiesScalarFieldEnum)[keyof typeof Payment_historiesScalarFieldEnum]


  export const Virtual_accountScalarFieldEnum: {
    id: 'id',
    order_id: 'order_id',
    billing_type: 'billing_type',
    client_id: 'client_id',
    customer_name: 'customer_name',
    customer_phone: 'customer_phone',
    customer_email: 'customer_email',
    description: 'description',
    trx_amount: 'trx_amount',
    trx_id: 'trx_id',
    type: 'type',
    va_number: 'va_number',
    datetime_expired: 'datetime_expired',
    payment_amount: 'payment_amount',
    student_id: 'student_id',
    status: 'status',
    references_number: 'references_number',
    datetime_payment: 'datetime_payment',
    created_at: 'created_at'
  };

  export type Virtual_accountScalarFieldEnum = (typeof Virtual_accountScalarFieldEnum)[keyof typeof Virtual_accountScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'PaymentTypeEnum'
   */
  export type EnumPaymentTypeEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentTypeEnum'>
    


  /**
   * Reference to a field of type 'PaymentTypeEnum[]'
   */
  export type ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentTypeEnum[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'SppFeeStatus'
   */
  export type EnumSppFeeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SppFeeStatus'>
    


  /**
   * Reference to a field of type 'SppFeeStatus[]'
   */
  export type ListEnumSppFeeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SppFeeStatus[]'>
    


  /**
   * Reference to a field of type 'SppBillStatus'
   */
  export type EnumSppBillStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SppBillStatus'>
    


  /**
   * Reference to a field of type 'SppBillStatus[]'
   */
  export type ListEnumSppBillStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SppBillStatus[]'>
    


  /**
   * Reference to a field of type 'InvoiceStatus'
   */
  export type EnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus'>
    


  /**
   * Reference to a field of type 'InvoiceStatus[]'
   */
  export type ListEnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus[]'>
    


  /**
   * Reference to a field of type 'PaymentMethod'
   */
  export type EnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod'>
    


  /**
   * Reference to a field of type 'PaymentMethod[]'
   */
  export type ListEnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type payment_typesWhereInput = {
    AND?: payment_typesWhereInput | payment_typesWhereInput[]
    OR?: payment_typesWhereInput[]
    NOT?: payment_typesWhereInput | payment_typesWhereInput[]
    id?: UuidFilter<"payment_types"> | string
    school_id?: UuidFilter<"payment_types"> | string
    title?: StringFilter<"payment_types"> | string
    description?: StringFilter<"payment_types"> | string
    type?: EnumPaymentTypeEnumNullableFilter<"payment_types"> | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFilter<"payment_types"> | Date | string
    created_by?: StringNullableFilter<"payment_types"> | string | null
    updated_at?: DateTimeNullableFilter<"payment_types"> | Date | string | null
    updated_by?: StringNullableFilter<"payment_types"> | string | null
    deleted_at?: DateTimeNullableFilter<"payment_types"> | Date | string | null
    deleted_by?: StringNullableFilter<"payment_types"> | string | null
    invoices?: InvoicesListRelationFilter
  }

  export type payment_typesOrderByWithRelationInput = {
    id?: SortOrder
    school_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    deleted_at?: SortOrderInput | SortOrder
    deleted_by?: SortOrderInput | SortOrder
    invoices?: invoicesOrderByRelationAggregateInput
  }

  export type payment_typesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: payment_typesWhereInput | payment_typesWhereInput[]
    OR?: payment_typesWhereInput[]
    NOT?: payment_typesWhereInput | payment_typesWhereInput[]
    school_id?: UuidFilter<"payment_types"> | string
    title?: StringFilter<"payment_types"> | string
    description?: StringFilter<"payment_types"> | string
    type?: EnumPaymentTypeEnumNullableFilter<"payment_types"> | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFilter<"payment_types"> | Date | string
    created_by?: StringNullableFilter<"payment_types"> | string | null
    updated_at?: DateTimeNullableFilter<"payment_types"> | Date | string | null
    updated_by?: StringNullableFilter<"payment_types"> | string | null
    deleted_at?: DateTimeNullableFilter<"payment_types"> | Date | string | null
    deleted_by?: StringNullableFilter<"payment_types"> | string | null
    invoices?: InvoicesListRelationFilter
  }, "id">

  export type payment_typesOrderByWithAggregationInput = {
    id?: SortOrder
    school_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    deleted_at?: SortOrderInput | SortOrder
    deleted_by?: SortOrderInput | SortOrder
    _count?: payment_typesCountOrderByAggregateInput
    _max?: payment_typesMaxOrderByAggregateInput
    _min?: payment_typesMinOrderByAggregateInput
  }

  export type payment_typesScalarWhereWithAggregatesInput = {
    AND?: payment_typesScalarWhereWithAggregatesInput | payment_typesScalarWhereWithAggregatesInput[]
    OR?: payment_typesScalarWhereWithAggregatesInput[]
    NOT?: payment_typesScalarWhereWithAggregatesInput | payment_typesScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"payment_types"> | string
    school_id?: UuidWithAggregatesFilter<"payment_types"> | string
    title?: StringWithAggregatesFilter<"payment_types"> | string
    description?: StringWithAggregatesFilter<"payment_types"> | string
    type?: EnumPaymentTypeEnumNullableWithAggregatesFilter<"payment_types"> | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeWithAggregatesFilter<"payment_types"> | Date | string
    created_by?: StringNullableWithAggregatesFilter<"payment_types"> | string | null
    updated_at?: DateTimeNullableWithAggregatesFilter<"payment_types"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"payment_types"> | string | null
    deleted_at?: DateTimeNullableWithAggregatesFilter<"payment_types"> | Date | string | null
    deleted_by?: StringNullableWithAggregatesFilter<"payment_types"> | string | null
  }

  export type spp_feesWhereInput = {
    AND?: spp_feesWhereInput | spp_feesWhereInput[]
    OR?: spp_feesWhereInput[]
    NOT?: spp_feesWhereInput | spp_feesWhereInput[]
    id?: UuidFilter<"spp_fees"> | string
    school_id?: UuidFilter<"spp_fees"> | string
    academic_year?: StringFilter<"spp_fees"> | string
    program_study?: StringNullableFilter<"spp_fees"> | string | null
    grade?: IntFilter<"spp_fees"> | number
    fee?: IntFilter<"spp_fees"> | number
    status?: EnumSppFeeStatusFilter<"spp_fees"> | $Enums.SppFeeStatus
    created_at?: DateTimeFilter<"spp_fees"> | Date | string
    created_by?: StringNullableFilter<"spp_fees"> | string | null
    updated_at?: DateTimeNullableFilter<"spp_fees"> | Date | string | null
    updated_by?: StringNullableFilter<"spp_fees"> | string | null
    deleted_at?: DateTimeNullableFilter<"spp_fees"> | Date | string | null
    deleted_by?: StringNullableFilter<"spp_fees"> | string | null
    spp_bills?: Spp_billsListRelationFilter
  }

  export type spp_feesOrderByWithRelationInput = {
    id?: SortOrder
    school_id?: SortOrder
    academic_year?: SortOrder
    program_study?: SortOrderInput | SortOrder
    grade?: SortOrder
    fee?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    deleted_at?: SortOrderInput | SortOrder
    deleted_by?: SortOrderInput | SortOrder
    spp_bills?: spp_billsOrderByRelationAggregateInput
  }

  export type spp_feesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: spp_feesWhereInput | spp_feesWhereInput[]
    OR?: spp_feesWhereInput[]
    NOT?: spp_feesWhereInput | spp_feesWhereInput[]
    school_id?: UuidFilter<"spp_fees"> | string
    academic_year?: StringFilter<"spp_fees"> | string
    program_study?: StringNullableFilter<"spp_fees"> | string | null
    grade?: IntFilter<"spp_fees"> | number
    fee?: IntFilter<"spp_fees"> | number
    status?: EnumSppFeeStatusFilter<"spp_fees"> | $Enums.SppFeeStatus
    created_at?: DateTimeFilter<"spp_fees"> | Date | string
    created_by?: StringNullableFilter<"spp_fees"> | string | null
    updated_at?: DateTimeNullableFilter<"spp_fees"> | Date | string | null
    updated_by?: StringNullableFilter<"spp_fees"> | string | null
    deleted_at?: DateTimeNullableFilter<"spp_fees"> | Date | string | null
    deleted_by?: StringNullableFilter<"spp_fees"> | string | null
    spp_bills?: Spp_billsListRelationFilter
  }, "id">

  export type spp_feesOrderByWithAggregationInput = {
    id?: SortOrder
    school_id?: SortOrder
    academic_year?: SortOrder
    program_study?: SortOrderInput | SortOrder
    grade?: SortOrder
    fee?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    deleted_at?: SortOrderInput | SortOrder
    deleted_by?: SortOrderInput | SortOrder
    _count?: spp_feesCountOrderByAggregateInput
    _avg?: spp_feesAvgOrderByAggregateInput
    _max?: spp_feesMaxOrderByAggregateInput
    _min?: spp_feesMinOrderByAggregateInput
    _sum?: spp_feesSumOrderByAggregateInput
  }

  export type spp_feesScalarWhereWithAggregatesInput = {
    AND?: spp_feesScalarWhereWithAggregatesInput | spp_feesScalarWhereWithAggregatesInput[]
    OR?: spp_feesScalarWhereWithAggregatesInput[]
    NOT?: spp_feesScalarWhereWithAggregatesInput | spp_feesScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"spp_fees"> | string
    school_id?: UuidWithAggregatesFilter<"spp_fees"> | string
    academic_year?: StringWithAggregatesFilter<"spp_fees"> | string
    program_study?: StringNullableWithAggregatesFilter<"spp_fees"> | string | null
    grade?: IntWithAggregatesFilter<"spp_fees"> | number
    fee?: IntWithAggregatesFilter<"spp_fees"> | number
    status?: EnumSppFeeStatusWithAggregatesFilter<"spp_fees"> | $Enums.SppFeeStatus
    created_at?: DateTimeWithAggregatesFilter<"spp_fees"> | Date | string
    created_by?: StringNullableWithAggregatesFilter<"spp_fees"> | string | null
    updated_at?: DateTimeNullableWithAggregatesFilter<"spp_fees"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"spp_fees"> | string | null
    deleted_at?: DateTimeNullableWithAggregatesFilter<"spp_fees"> | Date | string | null
    deleted_by?: StringNullableWithAggregatesFilter<"spp_fees"> | string | null
  }

  export type spp_billsWhereInput = {
    AND?: spp_billsWhereInput | spp_billsWhereInput[]
    OR?: spp_billsWhereInput[]
    NOT?: spp_billsWhereInput | spp_billsWhereInput[]
    id?: UuidFilter<"spp_bills"> | string
    student_id?: StringFilter<"spp_bills"> | string
    spp_fee_id?: UuidFilter<"spp_bills"> | string
    month?: IntFilter<"spp_bills"> | number
    year?: IntFilter<"spp_bills"> | number
    amount_due?: IntFilter<"spp_bills"> | number
    due_date?: DateTimeFilter<"spp_bills"> | Date | string
    status?: EnumSppBillStatusFilter<"spp_bills"> | $Enums.SppBillStatus
    paid_at?: DateTimeNullableFilter<"spp_bills"> | Date | string | null
    created_at?: DateTimeFilter<"spp_bills"> | Date | string
    created_by?: StringNullableFilter<"spp_bills"> | string | null
    updated_at?: DateTimeNullableFilter<"spp_bills"> | Date | string | null
    updated_by?: StringNullableFilter<"spp_bills"> | string | null
    payment_proof?: XOR<Payment_proofNullableScalarRelationFilter, payment_proofWhereInput> | null
    spp_fee?: XOR<Spp_feesScalarRelationFilter, spp_feesWhereInput>
  }

  export type spp_billsOrderByWithRelationInput = {
    id?: SortOrder
    student_id?: SortOrder
    spp_fee_id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    payment_proof?: payment_proofOrderByWithRelationInput
    spp_fee?: spp_feesOrderByWithRelationInput
  }

  export type spp_billsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: spp_billsWhereInput | spp_billsWhereInput[]
    OR?: spp_billsWhereInput[]
    NOT?: spp_billsWhereInput | spp_billsWhereInput[]
    student_id?: StringFilter<"spp_bills"> | string
    spp_fee_id?: UuidFilter<"spp_bills"> | string
    month?: IntFilter<"spp_bills"> | number
    year?: IntFilter<"spp_bills"> | number
    amount_due?: IntFilter<"spp_bills"> | number
    due_date?: DateTimeFilter<"spp_bills"> | Date | string
    status?: EnumSppBillStatusFilter<"spp_bills"> | $Enums.SppBillStatus
    paid_at?: DateTimeNullableFilter<"spp_bills"> | Date | string | null
    created_at?: DateTimeFilter<"spp_bills"> | Date | string
    created_by?: StringNullableFilter<"spp_bills"> | string | null
    updated_at?: DateTimeNullableFilter<"spp_bills"> | Date | string | null
    updated_by?: StringNullableFilter<"spp_bills"> | string | null
    payment_proof?: XOR<Payment_proofNullableScalarRelationFilter, payment_proofWhereInput> | null
    spp_fee?: XOR<Spp_feesScalarRelationFilter, spp_feesWhereInput>
  }, "id">

  export type spp_billsOrderByWithAggregationInput = {
    id?: SortOrder
    student_id?: SortOrder
    spp_fee_id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    _count?: spp_billsCountOrderByAggregateInput
    _avg?: spp_billsAvgOrderByAggregateInput
    _max?: spp_billsMaxOrderByAggregateInput
    _min?: spp_billsMinOrderByAggregateInput
    _sum?: spp_billsSumOrderByAggregateInput
  }

  export type spp_billsScalarWhereWithAggregatesInput = {
    AND?: spp_billsScalarWhereWithAggregatesInput | spp_billsScalarWhereWithAggregatesInput[]
    OR?: spp_billsScalarWhereWithAggregatesInput[]
    NOT?: spp_billsScalarWhereWithAggregatesInput | spp_billsScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"spp_bills"> | string
    student_id?: StringWithAggregatesFilter<"spp_bills"> | string
    spp_fee_id?: UuidWithAggregatesFilter<"spp_bills"> | string
    month?: IntWithAggregatesFilter<"spp_bills"> | number
    year?: IntWithAggregatesFilter<"spp_bills"> | number
    amount_due?: IntWithAggregatesFilter<"spp_bills"> | number
    due_date?: DateTimeWithAggregatesFilter<"spp_bills"> | Date | string
    status?: EnumSppBillStatusWithAggregatesFilter<"spp_bills"> | $Enums.SppBillStatus
    paid_at?: DateTimeNullableWithAggregatesFilter<"spp_bills"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"spp_bills"> | Date | string
    created_by?: StringNullableWithAggregatesFilter<"spp_bills"> | string | null
    updated_at?: DateTimeNullableWithAggregatesFilter<"spp_bills"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"spp_bills"> | string | null
  }

  export type invoicesWhereInput = {
    AND?: invoicesWhereInput | invoicesWhereInput[]
    OR?: invoicesWhereInput[]
    NOT?: invoicesWhereInput | invoicesWhereInput[]
    id?: UuidFilter<"invoices"> | string
    invoice_number?: StringFilter<"invoices"> | string
    school_id?: UuidFilter<"invoices"> | string
    student_id?: UuidFilter<"invoices"> | string
    issue_date?: DateTimeFilter<"invoices"> | Date | string
    due_date?: DateTimeNullableFilter<"invoices"> | Date | string | null
    status?: EnumInvoiceStatusFilter<"invoices"> | $Enums.InvoiceStatus
    paid_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    transaction_ref?: StringNullableFilter<"invoices"> | string | null
    total_amount?: IntFilter<"invoices"> | number
    payment_type_id?: UuidNullableFilter<"invoices"> | string | null
    description?: StringNullableFilter<"invoices"> | string | null
    created_at?: DateTimeFilter<"invoices"> | Date | string
    created_by?: StringNullableFilter<"invoices"> | string | null
    updated_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    updated_by?: StringNullableFilter<"invoices"> | string | null
    deleted_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    deleted_by?: StringNullableFilter<"invoices"> | string | null
    payment_type?: XOR<Payment_typesNullableScalarRelationFilter, payment_typesWhereInput> | null
    payment_proof?: XOR<Payment_proofNullableScalarRelationFilter, payment_proofWhereInput> | null
    payment_histories?: Payment_historiesListRelationFilter
    virtual_account?: Virtual_accountListRelationFilter
  }

  export type invoicesOrderByWithRelationInput = {
    id?: SortOrder
    invoice_number?: SortOrder
    school_id?: SortOrder
    student_id?: SortOrder
    issue_date?: SortOrder
    due_date?: SortOrderInput | SortOrder
    status?: SortOrder
    paid_at?: SortOrderInput | SortOrder
    transaction_ref?: SortOrderInput | SortOrder
    total_amount?: SortOrder
    payment_type_id?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    deleted_at?: SortOrderInput | SortOrder
    deleted_by?: SortOrderInput | SortOrder
    payment_type?: payment_typesOrderByWithRelationInput
    payment_proof?: payment_proofOrderByWithRelationInput
    payment_histories?: payment_historiesOrderByRelationAggregateInput
    virtual_account?: virtual_accountOrderByRelationAggregateInput
  }

  export type invoicesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    invoice_number?: string
    AND?: invoicesWhereInput | invoicesWhereInput[]
    OR?: invoicesWhereInput[]
    NOT?: invoicesWhereInput | invoicesWhereInput[]
    school_id?: UuidFilter<"invoices"> | string
    student_id?: UuidFilter<"invoices"> | string
    issue_date?: DateTimeFilter<"invoices"> | Date | string
    due_date?: DateTimeNullableFilter<"invoices"> | Date | string | null
    status?: EnumInvoiceStatusFilter<"invoices"> | $Enums.InvoiceStatus
    paid_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    transaction_ref?: StringNullableFilter<"invoices"> | string | null
    total_amount?: IntFilter<"invoices"> | number
    payment_type_id?: UuidNullableFilter<"invoices"> | string | null
    description?: StringNullableFilter<"invoices"> | string | null
    created_at?: DateTimeFilter<"invoices"> | Date | string
    created_by?: StringNullableFilter<"invoices"> | string | null
    updated_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    updated_by?: StringNullableFilter<"invoices"> | string | null
    deleted_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    deleted_by?: StringNullableFilter<"invoices"> | string | null
    payment_type?: XOR<Payment_typesNullableScalarRelationFilter, payment_typesWhereInput> | null
    payment_proof?: XOR<Payment_proofNullableScalarRelationFilter, payment_proofWhereInput> | null
    payment_histories?: Payment_historiesListRelationFilter
    virtual_account?: Virtual_accountListRelationFilter
  }, "id" | "invoice_number">

  export type invoicesOrderByWithAggregationInput = {
    id?: SortOrder
    invoice_number?: SortOrder
    school_id?: SortOrder
    student_id?: SortOrder
    issue_date?: SortOrder
    due_date?: SortOrderInput | SortOrder
    status?: SortOrder
    paid_at?: SortOrderInput | SortOrder
    transaction_ref?: SortOrderInput | SortOrder
    total_amount?: SortOrder
    payment_type_id?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    updated_at?: SortOrderInput | SortOrder
    updated_by?: SortOrderInput | SortOrder
    deleted_at?: SortOrderInput | SortOrder
    deleted_by?: SortOrderInput | SortOrder
    _count?: invoicesCountOrderByAggregateInput
    _avg?: invoicesAvgOrderByAggregateInput
    _max?: invoicesMaxOrderByAggregateInput
    _min?: invoicesMinOrderByAggregateInput
    _sum?: invoicesSumOrderByAggregateInput
  }

  export type invoicesScalarWhereWithAggregatesInput = {
    AND?: invoicesScalarWhereWithAggregatesInput | invoicesScalarWhereWithAggregatesInput[]
    OR?: invoicesScalarWhereWithAggregatesInput[]
    NOT?: invoicesScalarWhereWithAggregatesInput | invoicesScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"invoices"> | string
    invoice_number?: StringWithAggregatesFilter<"invoices"> | string
    school_id?: UuidWithAggregatesFilter<"invoices"> | string
    student_id?: UuidWithAggregatesFilter<"invoices"> | string
    issue_date?: DateTimeWithAggregatesFilter<"invoices"> | Date | string
    due_date?: DateTimeNullableWithAggregatesFilter<"invoices"> | Date | string | null
    status?: EnumInvoiceStatusWithAggregatesFilter<"invoices"> | $Enums.InvoiceStatus
    paid_at?: DateTimeNullableWithAggregatesFilter<"invoices"> | Date | string | null
    transaction_ref?: StringNullableWithAggregatesFilter<"invoices"> | string | null
    total_amount?: IntWithAggregatesFilter<"invoices"> | number
    payment_type_id?: UuidNullableWithAggregatesFilter<"invoices"> | string | null
    description?: StringNullableWithAggregatesFilter<"invoices"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"invoices"> | Date | string
    created_by?: StringNullableWithAggregatesFilter<"invoices"> | string | null
    updated_at?: DateTimeNullableWithAggregatesFilter<"invoices"> | Date | string | null
    updated_by?: StringNullableWithAggregatesFilter<"invoices"> | string | null
    deleted_at?: DateTimeNullableWithAggregatesFilter<"invoices"> | Date | string | null
    deleted_by?: StringNullableWithAggregatesFilter<"invoices"> | string | null
  }

  export type payment_proofWhereInput = {
    AND?: payment_proofWhereInput | payment_proofWhereInput[]
    OR?: payment_proofWhereInput[]
    NOT?: payment_proofWhereInput | payment_proofWhereInput[]
    id?: UuidFilter<"payment_proof"> | string
    invoice_id?: UuidNullableFilter<"payment_proof"> | string | null
    spp_bill_id?: UuidNullableFilter<"payment_proof"> | string | null
    payment_date?: DateTimeFilter<"payment_proof"> | Date | string
    payment_method?: EnumPaymentMethodNullableFilter<"payment_proof"> | $Enums.PaymentMethod | null
    payment_proof?: StringNullableFilter<"payment_proof"> | string | null
    payment_info?: JsonNullableFilter<"payment_proof">
    created_at?: DateTimeFilter<"payment_proof"> | Date | string
    created_by?: StringNullableFilter<"payment_proof"> | string | null
    invoice?: XOR<InvoicesNullableScalarRelationFilter, invoicesWhereInput> | null
    spp_bill?: XOR<Spp_billsNullableScalarRelationFilter, spp_billsWhereInput> | null
  }

  export type payment_proofOrderByWithRelationInput = {
    id?: SortOrder
    invoice_id?: SortOrderInput | SortOrder
    spp_bill_id?: SortOrderInput | SortOrder
    payment_date?: SortOrder
    payment_method?: SortOrderInput | SortOrder
    payment_proof?: SortOrderInput | SortOrder
    payment_info?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    invoice?: invoicesOrderByWithRelationInput
    spp_bill?: spp_billsOrderByWithRelationInput
  }

  export type payment_proofWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    invoice_id?: string
    spp_bill_id?: string
    AND?: payment_proofWhereInput | payment_proofWhereInput[]
    OR?: payment_proofWhereInput[]
    NOT?: payment_proofWhereInput | payment_proofWhereInput[]
    payment_date?: DateTimeFilter<"payment_proof"> | Date | string
    payment_method?: EnumPaymentMethodNullableFilter<"payment_proof"> | $Enums.PaymentMethod | null
    payment_proof?: StringNullableFilter<"payment_proof"> | string | null
    payment_info?: JsonNullableFilter<"payment_proof">
    created_at?: DateTimeFilter<"payment_proof"> | Date | string
    created_by?: StringNullableFilter<"payment_proof"> | string | null
    invoice?: XOR<InvoicesNullableScalarRelationFilter, invoicesWhereInput> | null
    spp_bill?: XOR<Spp_billsNullableScalarRelationFilter, spp_billsWhereInput> | null
  }, "id" | "invoice_id" | "spp_bill_id">

  export type payment_proofOrderByWithAggregationInput = {
    id?: SortOrder
    invoice_id?: SortOrderInput | SortOrder
    spp_bill_id?: SortOrderInput | SortOrder
    payment_date?: SortOrder
    payment_method?: SortOrderInput | SortOrder
    payment_proof?: SortOrderInput | SortOrder
    payment_info?: SortOrderInput | SortOrder
    created_at?: SortOrder
    created_by?: SortOrderInput | SortOrder
    _count?: payment_proofCountOrderByAggregateInput
    _max?: payment_proofMaxOrderByAggregateInput
    _min?: payment_proofMinOrderByAggregateInput
  }

  export type payment_proofScalarWhereWithAggregatesInput = {
    AND?: payment_proofScalarWhereWithAggregatesInput | payment_proofScalarWhereWithAggregatesInput[]
    OR?: payment_proofScalarWhereWithAggregatesInput[]
    NOT?: payment_proofScalarWhereWithAggregatesInput | payment_proofScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"payment_proof"> | string
    invoice_id?: UuidNullableWithAggregatesFilter<"payment_proof"> | string | null
    spp_bill_id?: UuidNullableWithAggregatesFilter<"payment_proof"> | string | null
    payment_date?: DateTimeWithAggregatesFilter<"payment_proof"> | Date | string
    payment_method?: EnumPaymentMethodNullableWithAggregatesFilter<"payment_proof"> | $Enums.PaymentMethod | null
    payment_proof?: StringNullableWithAggregatesFilter<"payment_proof"> | string | null
    payment_info?: JsonNullableWithAggregatesFilter<"payment_proof">
    created_at?: DateTimeWithAggregatesFilter<"payment_proof"> | Date | string
    created_by?: StringNullableWithAggregatesFilter<"payment_proof"> | string | null
  }

  export type payment_historiesWhereInput = {
    AND?: payment_historiesWhereInput | payment_historiesWhereInput[]
    OR?: payment_historiesWhereInput[]
    NOT?: payment_historiesWhereInput | payment_historiesWhereInput[]
    id?: IntFilter<"payment_histories"> | number
    invoice_id?: UuidFilter<"payment_histories"> | string
    created_at?: DateTimeFilter<"payment_histories"> | Date | string
    title?: StringFilter<"payment_histories"> | string
    description?: StringNullableFilter<"payment_histories"> | string | null
    invoice?: XOR<InvoicesScalarRelationFilter, invoicesWhereInput>
  }

  export type payment_historiesOrderByWithRelationInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    created_at?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    invoice?: invoicesOrderByWithRelationInput
  }

  export type payment_historiesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: payment_historiesWhereInput | payment_historiesWhereInput[]
    OR?: payment_historiesWhereInput[]
    NOT?: payment_historiesWhereInput | payment_historiesWhereInput[]
    invoice_id?: UuidFilter<"payment_histories"> | string
    created_at?: DateTimeFilter<"payment_histories"> | Date | string
    title?: StringFilter<"payment_histories"> | string
    description?: StringNullableFilter<"payment_histories"> | string | null
    invoice?: XOR<InvoicesScalarRelationFilter, invoicesWhereInput>
  }, "id">

  export type payment_historiesOrderByWithAggregationInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    created_at?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    _count?: payment_historiesCountOrderByAggregateInput
    _avg?: payment_historiesAvgOrderByAggregateInput
    _max?: payment_historiesMaxOrderByAggregateInput
    _min?: payment_historiesMinOrderByAggregateInput
    _sum?: payment_historiesSumOrderByAggregateInput
  }

  export type payment_historiesScalarWhereWithAggregatesInput = {
    AND?: payment_historiesScalarWhereWithAggregatesInput | payment_historiesScalarWhereWithAggregatesInput[]
    OR?: payment_historiesScalarWhereWithAggregatesInput[]
    NOT?: payment_historiesScalarWhereWithAggregatesInput | payment_historiesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"payment_histories"> | number
    invoice_id?: UuidWithAggregatesFilter<"payment_histories"> | string
    created_at?: DateTimeWithAggregatesFilter<"payment_histories"> | Date | string
    title?: StringWithAggregatesFilter<"payment_histories"> | string
    description?: StringNullableWithAggregatesFilter<"payment_histories"> | string | null
  }

  export type virtual_accountWhereInput = {
    AND?: virtual_accountWhereInput | virtual_accountWhereInput[]
    OR?: virtual_accountWhereInput[]
    NOT?: virtual_accountWhereInput | virtual_accountWhereInput[]
    id?: IntFilter<"virtual_account"> | number
    order_id?: StringFilter<"virtual_account"> | string
    billing_type?: StringFilter<"virtual_account"> | string
    client_id?: StringFilter<"virtual_account"> | string
    customer_name?: StringFilter<"virtual_account"> | string
    customer_phone?: StringFilter<"virtual_account"> | string
    customer_email?: StringFilter<"virtual_account"> | string
    description?: StringFilter<"virtual_account"> | string
    trx_amount?: StringFilter<"virtual_account"> | string
    trx_id?: StringFilter<"virtual_account"> | string
    type?: StringFilter<"virtual_account"> | string
    va_number?: StringFilter<"virtual_account"> | string
    datetime_expired?: DateTimeFilter<"virtual_account"> | Date | string
    payment_amount?: StringNullableFilter<"virtual_account"> | string | null
    student_id?: StringFilter<"virtual_account"> | string
    status?: StringFilter<"virtual_account"> | string
    references_number?: StringNullableFilter<"virtual_account"> | string | null
    datetime_payment?: DateTimeNullableFilter<"virtual_account"> | Date | string | null
    created_at?: DateTimeFilter<"virtual_account"> | Date | string
    invoice?: XOR<InvoicesScalarRelationFilter, invoicesWhereInput>
  }

  export type virtual_accountOrderByWithRelationInput = {
    id?: SortOrder
    order_id?: SortOrder
    billing_type?: SortOrder
    client_id?: SortOrder
    customer_name?: SortOrder
    customer_phone?: SortOrder
    customer_email?: SortOrder
    description?: SortOrder
    trx_amount?: SortOrder
    trx_id?: SortOrder
    type?: SortOrder
    va_number?: SortOrder
    datetime_expired?: SortOrder
    payment_amount?: SortOrderInput | SortOrder
    student_id?: SortOrder
    status?: SortOrder
    references_number?: SortOrderInput | SortOrder
    datetime_payment?: SortOrderInput | SortOrder
    created_at?: SortOrder
    invoice?: invoicesOrderByWithRelationInput
  }

  export type virtual_accountWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: virtual_accountWhereInput | virtual_accountWhereInput[]
    OR?: virtual_accountWhereInput[]
    NOT?: virtual_accountWhereInput | virtual_accountWhereInput[]
    order_id?: StringFilter<"virtual_account"> | string
    billing_type?: StringFilter<"virtual_account"> | string
    client_id?: StringFilter<"virtual_account"> | string
    customer_name?: StringFilter<"virtual_account"> | string
    customer_phone?: StringFilter<"virtual_account"> | string
    customer_email?: StringFilter<"virtual_account"> | string
    description?: StringFilter<"virtual_account"> | string
    trx_amount?: StringFilter<"virtual_account"> | string
    trx_id?: StringFilter<"virtual_account"> | string
    type?: StringFilter<"virtual_account"> | string
    va_number?: StringFilter<"virtual_account"> | string
    datetime_expired?: DateTimeFilter<"virtual_account"> | Date | string
    payment_amount?: StringNullableFilter<"virtual_account"> | string | null
    student_id?: StringFilter<"virtual_account"> | string
    status?: StringFilter<"virtual_account"> | string
    references_number?: StringNullableFilter<"virtual_account"> | string | null
    datetime_payment?: DateTimeNullableFilter<"virtual_account"> | Date | string | null
    created_at?: DateTimeFilter<"virtual_account"> | Date | string
    invoice?: XOR<InvoicesScalarRelationFilter, invoicesWhereInput>
  }, "id">

  export type virtual_accountOrderByWithAggregationInput = {
    id?: SortOrder
    order_id?: SortOrder
    billing_type?: SortOrder
    client_id?: SortOrder
    customer_name?: SortOrder
    customer_phone?: SortOrder
    customer_email?: SortOrder
    description?: SortOrder
    trx_amount?: SortOrder
    trx_id?: SortOrder
    type?: SortOrder
    va_number?: SortOrder
    datetime_expired?: SortOrder
    payment_amount?: SortOrderInput | SortOrder
    student_id?: SortOrder
    status?: SortOrder
    references_number?: SortOrderInput | SortOrder
    datetime_payment?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: virtual_accountCountOrderByAggregateInput
    _avg?: virtual_accountAvgOrderByAggregateInput
    _max?: virtual_accountMaxOrderByAggregateInput
    _min?: virtual_accountMinOrderByAggregateInput
    _sum?: virtual_accountSumOrderByAggregateInput
  }

  export type virtual_accountScalarWhereWithAggregatesInput = {
    AND?: virtual_accountScalarWhereWithAggregatesInput | virtual_accountScalarWhereWithAggregatesInput[]
    OR?: virtual_accountScalarWhereWithAggregatesInput[]
    NOT?: virtual_accountScalarWhereWithAggregatesInput | virtual_accountScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"virtual_account"> | number
    order_id?: StringWithAggregatesFilter<"virtual_account"> | string
    billing_type?: StringWithAggregatesFilter<"virtual_account"> | string
    client_id?: StringWithAggregatesFilter<"virtual_account"> | string
    customer_name?: StringWithAggregatesFilter<"virtual_account"> | string
    customer_phone?: StringWithAggregatesFilter<"virtual_account"> | string
    customer_email?: StringWithAggregatesFilter<"virtual_account"> | string
    description?: StringWithAggregatesFilter<"virtual_account"> | string
    trx_amount?: StringWithAggregatesFilter<"virtual_account"> | string
    trx_id?: StringWithAggregatesFilter<"virtual_account"> | string
    type?: StringWithAggregatesFilter<"virtual_account"> | string
    va_number?: StringWithAggregatesFilter<"virtual_account"> | string
    datetime_expired?: DateTimeWithAggregatesFilter<"virtual_account"> | Date | string
    payment_amount?: StringNullableWithAggregatesFilter<"virtual_account"> | string | null
    student_id?: StringWithAggregatesFilter<"virtual_account"> | string
    status?: StringWithAggregatesFilter<"virtual_account"> | string
    references_number?: StringNullableWithAggregatesFilter<"virtual_account"> | string | null
    datetime_payment?: DateTimeNullableWithAggregatesFilter<"virtual_account"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"virtual_account"> | Date | string
  }

  export type payment_typesCreateInput = {
    id?: string
    school_id: string
    title: string
    description: string
    type?: $Enums.PaymentTypeEnum | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    invoices?: invoicesCreateNestedManyWithoutPayment_typeInput
  }

  export type payment_typesUncheckedCreateInput = {
    id?: string
    school_id: string
    title: string
    description: string
    type?: $Enums.PaymentTypeEnum | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    invoices?: invoicesUncheckedCreateNestedManyWithoutPayment_typeInput
  }

  export type payment_typesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumPaymentTypeEnumFieldUpdateOperationsInput | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    invoices?: invoicesUpdateManyWithoutPayment_typeNestedInput
  }

  export type payment_typesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumPaymentTypeEnumFieldUpdateOperationsInput | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    invoices?: invoicesUncheckedUpdateManyWithoutPayment_typeNestedInput
  }

  export type payment_typesCreateManyInput = {
    id?: string
    school_id: string
    title: string
    description: string
    type?: $Enums.PaymentTypeEnum | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type payment_typesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumPaymentTypeEnumFieldUpdateOperationsInput | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_typesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumPaymentTypeEnumFieldUpdateOperationsInput | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_feesCreateInput = {
    id?: string
    school_id: string
    academic_year: string
    program_study?: string | null
    grade: number
    fee: number
    status: $Enums.SppFeeStatus
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    spp_bills?: spp_billsCreateNestedManyWithoutSpp_feeInput
  }

  export type spp_feesUncheckedCreateInput = {
    id?: string
    school_id: string
    academic_year: string
    program_study?: string | null
    grade: number
    fee: number
    status: $Enums.SppFeeStatus
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    spp_bills?: spp_billsUncheckedCreateNestedManyWithoutSpp_feeInput
  }

  export type spp_feesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    academic_year?: StringFieldUpdateOperationsInput | string
    program_study?: NullableStringFieldUpdateOperationsInput | string | null
    grade?: IntFieldUpdateOperationsInput | number
    fee?: IntFieldUpdateOperationsInput | number
    status?: EnumSppFeeStatusFieldUpdateOperationsInput | $Enums.SppFeeStatus
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    spp_bills?: spp_billsUpdateManyWithoutSpp_feeNestedInput
  }

  export type spp_feesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    academic_year?: StringFieldUpdateOperationsInput | string
    program_study?: NullableStringFieldUpdateOperationsInput | string | null
    grade?: IntFieldUpdateOperationsInput | number
    fee?: IntFieldUpdateOperationsInput | number
    status?: EnumSppFeeStatusFieldUpdateOperationsInput | $Enums.SppFeeStatus
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    spp_bills?: spp_billsUncheckedUpdateManyWithoutSpp_feeNestedInput
  }

  export type spp_feesCreateManyInput = {
    id?: string
    school_id: string
    academic_year: string
    program_study?: string | null
    grade: number
    fee: number
    status: $Enums.SppFeeStatus
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type spp_feesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    academic_year?: StringFieldUpdateOperationsInput | string
    program_study?: NullableStringFieldUpdateOperationsInput | string | null
    grade?: IntFieldUpdateOperationsInput | number
    fee?: IntFieldUpdateOperationsInput | number
    status?: EnumSppFeeStatusFieldUpdateOperationsInput | $Enums.SppFeeStatus
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_feesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    academic_year?: StringFieldUpdateOperationsInput | string
    program_study?: NullableStringFieldUpdateOperationsInput | string | null
    grade?: IntFieldUpdateOperationsInput | number
    fee?: IntFieldUpdateOperationsInput | number
    status?: EnumSppFeeStatusFieldUpdateOperationsInput | $Enums.SppFeeStatus
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_billsCreateInput = {
    id?: string
    student_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    payment_proof?: payment_proofCreateNestedOneWithoutSpp_billInput
    spp_fee: spp_feesCreateNestedOneWithoutSpp_billsInput
  }

  export type spp_billsUncheckedCreateInput = {
    id?: string
    student_id: string
    spp_fee_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    payment_proof?: payment_proofUncheckedCreateNestedOneWithoutSpp_billInput
  }

  export type spp_billsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUpdateOneWithoutSpp_billNestedInput
    spp_fee?: spp_feesUpdateOneRequiredWithoutSpp_billsNestedInput
  }

  export type spp_billsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    spp_fee_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUncheckedUpdateOneWithoutSpp_billNestedInput
  }

  export type spp_billsCreateManyInput = {
    id?: string
    student_id: string
    spp_fee_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
  }

  export type spp_billsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_billsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    spp_fee_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type invoicesCreateInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_type?: payment_typesCreateNestedOneWithoutInvoicesInput
    payment_proof?: payment_proofCreateNestedOneWithoutInvoiceInput
    payment_histories?: payment_historiesCreateNestedManyWithoutInvoiceInput
    virtual_account?: virtual_accountCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesUncheckedCreateInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    payment_type_id?: string | null
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_proof?: payment_proofUncheckedCreateNestedOneWithoutInvoiceInput
    payment_histories?: payment_historiesUncheckedCreateNestedManyWithoutInvoiceInput
    virtual_account?: virtual_accountUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_type?: payment_typesUpdateOneWithoutInvoicesNestedInput
    payment_proof?: payment_proofUpdateOneWithoutInvoiceNestedInput
    payment_histories?: payment_historiesUpdateManyWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    payment_type_id?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUncheckedUpdateOneWithoutInvoiceNestedInput
    payment_histories?: payment_historiesUncheckedUpdateManyWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesCreateManyInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    payment_type_id?: string | null
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type invoicesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type invoicesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    payment_type_id?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_proofCreateInput = {
    id?: string
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
    invoice?: invoicesCreateNestedOneWithoutPayment_proofInput
    spp_bill?: spp_billsCreateNestedOneWithoutPayment_proofInput
  }

  export type payment_proofUncheckedCreateInput = {
    id?: string
    invoice_id?: string | null
    spp_bill_id?: string | null
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
  }

  export type payment_proofUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: invoicesUpdateOneWithoutPayment_proofNestedInput
    spp_bill?: spp_billsUpdateOneWithoutPayment_proofNestedInput
  }

  export type payment_proofUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_id?: NullableStringFieldUpdateOperationsInput | string | null
    spp_bill_id?: NullableStringFieldUpdateOperationsInput | string | null
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_proofCreateManyInput = {
    id?: string
    invoice_id?: string | null
    spp_bill_id?: string | null
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
  }

  export type payment_proofUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_proofUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_id?: NullableStringFieldUpdateOperationsInput | string | null
    spp_bill_id?: NullableStringFieldUpdateOperationsInput | string | null
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesCreateInput = {
    created_at?: Date | string
    title: string
    description?: string | null
    invoice: invoicesCreateNestedOneWithoutPayment_historiesInput
  }

  export type payment_historiesUncheckedCreateInput = {
    id?: number
    invoice_id: string
    created_at?: Date | string
    title: string
    description?: string | null
  }

  export type payment_historiesUpdateInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: invoicesUpdateOneRequiredWithoutPayment_historiesNestedInput
  }

  export type payment_historiesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    invoice_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesCreateManyInput = {
    id?: number
    invoice_id: string
    created_at?: Date | string
    title: string
    description?: string | null
  }

  export type payment_historiesUpdateManyMutationInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    invoice_id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type virtual_accountCreateInput = {
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date | string
    payment_amount?: string | null
    student_id: string
    status?: string
    references_number?: string | null
    datetime_payment?: Date | string | null
    created_at?: Date | string
    invoice: invoicesCreateNestedOneWithoutVirtual_accountInput
  }

  export type virtual_accountUncheckedCreateInput = {
    id?: number
    order_id: string
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date | string
    payment_amount?: string | null
    student_id: string
    status?: string
    references_number?: string | null
    datetime_payment?: Date | string | null
    created_at?: Date | string
  }

  export type virtual_accountUpdateInput = {
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    invoice?: invoicesUpdateOneRequiredWithoutVirtual_accountNestedInput
  }

  export type virtual_accountUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    order_id?: StringFieldUpdateOperationsInput | string
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type virtual_accountCreateManyInput = {
    id?: number
    order_id: string
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date | string
    payment_amount?: string | null
    student_id: string
    status?: string
    references_number?: string | null
    datetime_payment?: Date | string | null
    created_at?: Date | string
  }

  export type virtual_accountUpdateManyMutationInput = {
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type virtual_accountUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    order_id?: StringFieldUpdateOperationsInput | string
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumPaymentTypeEnumNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTypeEnum | EnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel> | $Enums.PaymentTypeEnum | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type InvoicesListRelationFilter = {
    every?: invoicesWhereInput
    some?: invoicesWhereInput
    none?: invoicesWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type invoicesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type payment_typesCountOrderByAggregateInput = {
    id?: SortOrder
    school_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type payment_typesMaxOrderByAggregateInput = {
    id?: SortOrder
    school_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type payment_typesMinOrderByAggregateInput = {
    id?: SortOrder
    school_id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumPaymentTypeEnumNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTypeEnum | EnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentTypeEnumNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentTypeEnum | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel>
    _max?: NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumSppFeeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SppFeeStatus | EnumSppFeeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppFeeStatusFilter<$PrismaModel> | $Enums.SppFeeStatus
  }

  export type Spp_billsListRelationFilter = {
    every?: spp_billsWhereInput
    some?: spp_billsWhereInput
    none?: spp_billsWhereInput
  }

  export type spp_billsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type spp_feesCountOrderByAggregateInput = {
    id?: SortOrder
    school_id?: SortOrder
    academic_year?: SortOrder
    program_study?: SortOrder
    grade?: SortOrder
    fee?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type spp_feesAvgOrderByAggregateInput = {
    grade?: SortOrder
    fee?: SortOrder
  }

  export type spp_feesMaxOrderByAggregateInput = {
    id?: SortOrder
    school_id?: SortOrder
    academic_year?: SortOrder
    program_study?: SortOrder
    grade?: SortOrder
    fee?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type spp_feesMinOrderByAggregateInput = {
    id?: SortOrder
    school_id?: SortOrder
    academic_year?: SortOrder
    program_study?: SortOrder
    grade?: SortOrder
    fee?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type spp_feesSumOrderByAggregateInput = {
    grade?: SortOrder
    fee?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumSppFeeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SppFeeStatus | EnumSppFeeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppFeeStatusWithAggregatesFilter<$PrismaModel> | $Enums.SppFeeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSppFeeStatusFilter<$PrismaModel>
    _max?: NestedEnumSppFeeStatusFilter<$PrismaModel>
  }

  export type EnumSppBillStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SppBillStatus | EnumSppBillStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppBillStatusFilter<$PrismaModel> | $Enums.SppBillStatus
  }

  export type Payment_proofNullableScalarRelationFilter = {
    is?: payment_proofWhereInput | null
    isNot?: payment_proofWhereInput | null
  }

  export type Spp_feesScalarRelationFilter = {
    is?: spp_feesWhereInput
    isNot?: spp_feesWhereInput
  }

  export type spp_billsCountOrderByAggregateInput = {
    id?: SortOrder
    student_id?: SortOrder
    spp_fee_id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
  }

  export type spp_billsAvgOrderByAggregateInput = {
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
  }

  export type spp_billsMaxOrderByAggregateInput = {
    id?: SortOrder
    student_id?: SortOrder
    spp_fee_id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
  }

  export type spp_billsMinOrderByAggregateInput = {
    id?: SortOrder
    student_id?: SortOrder
    spp_fee_id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
  }

  export type spp_billsSumOrderByAggregateInput = {
    month?: SortOrder
    year?: SortOrder
    amount_due?: SortOrder
  }

  export type EnumSppBillStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SppBillStatus | EnumSppBillStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppBillStatusWithAggregatesFilter<$PrismaModel> | $Enums.SppBillStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSppBillStatusFilter<$PrismaModel>
    _max?: NestedEnumSppBillStatusFilter<$PrismaModel>
  }

  export type EnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type Payment_typesNullableScalarRelationFilter = {
    is?: payment_typesWhereInput | null
    isNot?: payment_typesWhereInput | null
  }

  export type Payment_historiesListRelationFilter = {
    every?: payment_historiesWhereInput
    some?: payment_historiesWhereInput
    none?: payment_historiesWhereInput
  }

  export type Virtual_accountListRelationFilter = {
    every?: virtual_accountWhereInput
    some?: virtual_accountWhereInput
    none?: virtual_accountWhereInput
  }

  export type payment_historiesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type virtual_accountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type invoicesCountOrderByAggregateInput = {
    id?: SortOrder
    invoice_number?: SortOrder
    school_id?: SortOrder
    student_id?: SortOrder
    issue_date?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrder
    transaction_ref?: SortOrder
    total_amount?: SortOrder
    payment_type_id?: SortOrder
    description?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type invoicesAvgOrderByAggregateInput = {
    total_amount?: SortOrder
  }

  export type invoicesMaxOrderByAggregateInput = {
    id?: SortOrder
    invoice_number?: SortOrder
    school_id?: SortOrder
    student_id?: SortOrder
    issue_date?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrder
    transaction_ref?: SortOrder
    total_amount?: SortOrder
    payment_type_id?: SortOrder
    description?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type invoicesMinOrderByAggregateInput = {
    id?: SortOrder
    invoice_number?: SortOrder
    school_id?: SortOrder
    student_id?: SortOrder
    issue_date?: SortOrder
    due_date?: SortOrder
    status?: SortOrder
    paid_at?: SortOrder
    transaction_ref?: SortOrder
    total_amount?: SortOrder
    payment_type_id?: SortOrder
    description?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
    updated_at?: SortOrder
    updated_by?: SortOrder
    deleted_at?: SortOrder
    deleted_by?: SortOrder
  }

  export type invoicesSumOrderByAggregateInput = {
    total_amount?: SortOrder
  }

  export type EnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInvoiceStatusFilter<$PrismaModel>
    _max?: NestedEnumInvoiceStatusFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumPaymentMethodNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentMethodNullableFilter<$PrismaModel> | $Enums.PaymentMethod | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type InvoicesNullableScalarRelationFilter = {
    is?: invoicesWhereInput | null
    isNot?: invoicesWhereInput | null
  }

  export type Spp_billsNullableScalarRelationFilter = {
    is?: spp_billsWhereInput | null
    isNot?: spp_billsWhereInput | null
  }

  export type payment_proofCountOrderByAggregateInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    spp_bill_id?: SortOrder
    payment_date?: SortOrder
    payment_method?: SortOrder
    payment_proof?: SortOrder
    payment_info?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
  }

  export type payment_proofMaxOrderByAggregateInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    spp_bill_id?: SortOrder
    payment_date?: SortOrder
    payment_method?: SortOrder
    payment_proof?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
  }

  export type payment_proofMinOrderByAggregateInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    spp_bill_id?: SortOrder
    payment_date?: SortOrder
    payment_method?: SortOrder
    payment_proof?: SortOrder
    created_at?: SortOrder
    created_by?: SortOrder
  }

  export type EnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumPaymentMethodNullableFilter<$PrismaModel>
    _max?: NestedEnumPaymentMethodNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type InvoicesScalarRelationFilter = {
    is?: invoicesWhereInput
    isNot?: invoicesWhereInput
  }

  export type payment_historiesCountOrderByAggregateInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    created_at?: SortOrder
    title?: SortOrder
    description?: SortOrder
  }

  export type payment_historiesAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type payment_historiesMaxOrderByAggregateInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    created_at?: SortOrder
    title?: SortOrder
    description?: SortOrder
  }

  export type payment_historiesMinOrderByAggregateInput = {
    id?: SortOrder
    invoice_id?: SortOrder
    created_at?: SortOrder
    title?: SortOrder
    description?: SortOrder
  }

  export type payment_historiesSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type virtual_accountCountOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    billing_type?: SortOrder
    client_id?: SortOrder
    customer_name?: SortOrder
    customer_phone?: SortOrder
    customer_email?: SortOrder
    description?: SortOrder
    trx_amount?: SortOrder
    trx_id?: SortOrder
    type?: SortOrder
    va_number?: SortOrder
    datetime_expired?: SortOrder
    payment_amount?: SortOrder
    student_id?: SortOrder
    status?: SortOrder
    references_number?: SortOrder
    datetime_payment?: SortOrder
    created_at?: SortOrder
  }

  export type virtual_accountAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type virtual_accountMaxOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    billing_type?: SortOrder
    client_id?: SortOrder
    customer_name?: SortOrder
    customer_phone?: SortOrder
    customer_email?: SortOrder
    description?: SortOrder
    trx_amount?: SortOrder
    trx_id?: SortOrder
    type?: SortOrder
    va_number?: SortOrder
    datetime_expired?: SortOrder
    payment_amount?: SortOrder
    student_id?: SortOrder
    status?: SortOrder
    references_number?: SortOrder
    datetime_payment?: SortOrder
    created_at?: SortOrder
  }

  export type virtual_accountMinOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    billing_type?: SortOrder
    client_id?: SortOrder
    customer_name?: SortOrder
    customer_phone?: SortOrder
    customer_email?: SortOrder
    description?: SortOrder
    trx_amount?: SortOrder
    trx_id?: SortOrder
    type?: SortOrder
    va_number?: SortOrder
    datetime_expired?: SortOrder
    payment_amount?: SortOrder
    student_id?: SortOrder
    status?: SortOrder
    references_number?: SortOrder
    datetime_payment?: SortOrder
    created_at?: SortOrder
  }

  export type virtual_accountSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type invoicesCreateNestedManyWithoutPayment_typeInput = {
    create?: XOR<invoicesCreateWithoutPayment_typeInput, invoicesUncheckedCreateWithoutPayment_typeInput> | invoicesCreateWithoutPayment_typeInput[] | invoicesUncheckedCreateWithoutPayment_typeInput[]
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_typeInput | invoicesCreateOrConnectWithoutPayment_typeInput[]
    createMany?: invoicesCreateManyPayment_typeInputEnvelope
    connect?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
  }

  export type invoicesUncheckedCreateNestedManyWithoutPayment_typeInput = {
    create?: XOR<invoicesCreateWithoutPayment_typeInput, invoicesUncheckedCreateWithoutPayment_typeInput> | invoicesCreateWithoutPayment_typeInput[] | invoicesUncheckedCreateWithoutPayment_typeInput[]
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_typeInput | invoicesCreateOrConnectWithoutPayment_typeInput[]
    createMany?: invoicesCreateManyPayment_typeInputEnvelope
    connect?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableEnumPaymentTypeEnumFieldUpdateOperationsInput = {
    set?: $Enums.PaymentTypeEnum | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type invoicesUpdateManyWithoutPayment_typeNestedInput = {
    create?: XOR<invoicesCreateWithoutPayment_typeInput, invoicesUncheckedCreateWithoutPayment_typeInput> | invoicesCreateWithoutPayment_typeInput[] | invoicesUncheckedCreateWithoutPayment_typeInput[]
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_typeInput | invoicesCreateOrConnectWithoutPayment_typeInput[]
    upsert?: invoicesUpsertWithWhereUniqueWithoutPayment_typeInput | invoicesUpsertWithWhereUniqueWithoutPayment_typeInput[]
    createMany?: invoicesCreateManyPayment_typeInputEnvelope
    set?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    disconnect?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    delete?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    connect?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    update?: invoicesUpdateWithWhereUniqueWithoutPayment_typeInput | invoicesUpdateWithWhereUniqueWithoutPayment_typeInput[]
    updateMany?: invoicesUpdateManyWithWhereWithoutPayment_typeInput | invoicesUpdateManyWithWhereWithoutPayment_typeInput[]
    deleteMany?: invoicesScalarWhereInput | invoicesScalarWhereInput[]
  }

  export type invoicesUncheckedUpdateManyWithoutPayment_typeNestedInput = {
    create?: XOR<invoicesCreateWithoutPayment_typeInput, invoicesUncheckedCreateWithoutPayment_typeInput> | invoicesCreateWithoutPayment_typeInput[] | invoicesUncheckedCreateWithoutPayment_typeInput[]
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_typeInput | invoicesCreateOrConnectWithoutPayment_typeInput[]
    upsert?: invoicesUpsertWithWhereUniqueWithoutPayment_typeInput | invoicesUpsertWithWhereUniqueWithoutPayment_typeInput[]
    createMany?: invoicesCreateManyPayment_typeInputEnvelope
    set?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    disconnect?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    delete?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    connect?: invoicesWhereUniqueInput | invoicesWhereUniqueInput[]
    update?: invoicesUpdateWithWhereUniqueWithoutPayment_typeInput | invoicesUpdateWithWhereUniqueWithoutPayment_typeInput[]
    updateMany?: invoicesUpdateManyWithWhereWithoutPayment_typeInput | invoicesUpdateManyWithWhereWithoutPayment_typeInput[]
    deleteMany?: invoicesScalarWhereInput | invoicesScalarWhereInput[]
  }

  export type spp_billsCreateNestedManyWithoutSpp_feeInput = {
    create?: XOR<spp_billsCreateWithoutSpp_feeInput, spp_billsUncheckedCreateWithoutSpp_feeInput> | spp_billsCreateWithoutSpp_feeInput[] | spp_billsUncheckedCreateWithoutSpp_feeInput[]
    connectOrCreate?: spp_billsCreateOrConnectWithoutSpp_feeInput | spp_billsCreateOrConnectWithoutSpp_feeInput[]
    createMany?: spp_billsCreateManySpp_feeInputEnvelope
    connect?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
  }

  export type spp_billsUncheckedCreateNestedManyWithoutSpp_feeInput = {
    create?: XOR<spp_billsCreateWithoutSpp_feeInput, spp_billsUncheckedCreateWithoutSpp_feeInput> | spp_billsCreateWithoutSpp_feeInput[] | spp_billsUncheckedCreateWithoutSpp_feeInput[]
    connectOrCreate?: spp_billsCreateOrConnectWithoutSpp_feeInput | spp_billsCreateOrConnectWithoutSpp_feeInput[]
    createMany?: spp_billsCreateManySpp_feeInputEnvelope
    connect?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumSppFeeStatusFieldUpdateOperationsInput = {
    set?: $Enums.SppFeeStatus
  }

  export type spp_billsUpdateManyWithoutSpp_feeNestedInput = {
    create?: XOR<spp_billsCreateWithoutSpp_feeInput, spp_billsUncheckedCreateWithoutSpp_feeInput> | spp_billsCreateWithoutSpp_feeInput[] | spp_billsUncheckedCreateWithoutSpp_feeInput[]
    connectOrCreate?: spp_billsCreateOrConnectWithoutSpp_feeInput | spp_billsCreateOrConnectWithoutSpp_feeInput[]
    upsert?: spp_billsUpsertWithWhereUniqueWithoutSpp_feeInput | spp_billsUpsertWithWhereUniqueWithoutSpp_feeInput[]
    createMany?: spp_billsCreateManySpp_feeInputEnvelope
    set?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    disconnect?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    delete?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    connect?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    update?: spp_billsUpdateWithWhereUniqueWithoutSpp_feeInput | spp_billsUpdateWithWhereUniqueWithoutSpp_feeInput[]
    updateMany?: spp_billsUpdateManyWithWhereWithoutSpp_feeInput | spp_billsUpdateManyWithWhereWithoutSpp_feeInput[]
    deleteMany?: spp_billsScalarWhereInput | spp_billsScalarWhereInput[]
  }

  export type spp_billsUncheckedUpdateManyWithoutSpp_feeNestedInput = {
    create?: XOR<spp_billsCreateWithoutSpp_feeInput, spp_billsUncheckedCreateWithoutSpp_feeInput> | spp_billsCreateWithoutSpp_feeInput[] | spp_billsUncheckedCreateWithoutSpp_feeInput[]
    connectOrCreate?: spp_billsCreateOrConnectWithoutSpp_feeInput | spp_billsCreateOrConnectWithoutSpp_feeInput[]
    upsert?: spp_billsUpsertWithWhereUniqueWithoutSpp_feeInput | spp_billsUpsertWithWhereUniqueWithoutSpp_feeInput[]
    createMany?: spp_billsCreateManySpp_feeInputEnvelope
    set?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    disconnect?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    delete?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    connect?: spp_billsWhereUniqueInput | spp_billsWhereUniqueInput[]
    update?: spp_billsUpdateWithWhereUniqueWithoutSpp_feeInput | spp_billsUpdateWithWhereUniqueWithoutSpp_feeInput[]
    updateMany?: spp_billsUpdateManyWithWhereWithoutSpp_feeInput | spp_billsUpdateManyWithWhereWithoutSpp_feeInput[]
    deleteMany?: spp_billsScalarWhereInput | spp_billsScalarWhereInput[]
  }

  export type payment_proofCreateNestedOneWithoutSpp_billInput = {
    create?: XOR<payment_proofCreateWithoutSpp_billInput, payment_proofUncheckedCreateWithoutSpp_billInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutSpp_billInput
    connect?: payment_proofWhereUniqueInput
  }

  export type spp_feesCreateNestedOneWithoutSpp_billsInput = {
    create?: XOR<spp_feesCreateWithoutSpp_billsInput, spp_feesUncheckedCreateWithoutSpp_billsInput>
    connectOrCreate?: spp_feesCreateOrConnectWithoutSpp_billsInput
    connect?: spp_feesWhereUniqueInput
  }

  export type payment_proofUncheckedCreateNestedOneWithoutSpp_billInput = {
    create?: XOR<payment_proofCreateWithoutSpp_billInput, payment_proofUncheckedCreateWithoutSpp_billInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutSpp_billInput
    connect?: payment_proofWhereUniqueInput
  }

  export type EnumSppBillStatusFieldUpdateOperationsInput = {
    set?: $Enums.SppBillStatus
  }

  export type payment_proofUpdateOneWithoutSpp_billNestedInput = {
    create?: XOR<payment_proofCreateWithoutSpp_billInput, payment_proofUncheckedCreateWithoutSpp_billInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutSpp_billInput
    upsert?: payment_proofUpsertWithoutSpp_billInput
    disconnect?: payment_proofWhereInput | boolean
    delete?: payment_proofWhereInput | boolean
    connect?: payment_proofWhereUniqueInput
    update?: XOR<XOR<payment_proofUpdateToOneWithWhereWithoutSpp_billInput, payment_proofUpdateWithoutSpp_billInput>, payment_proofUncheckedUpdateWithoutSpp_billInput>
  }

  export type spp_feesUpdateOneRequiredWithoutSpp_billsNestedInput = {
    create?: XOR<spp_feesCreateWithoutSpp_billsInput, spp_feesUncheckedCreateWithoutSpp_billsInput>
    connectOrCreate?: spp_feesCreateOrConnectWithoutSpp_billsInput
    upsert?: spp_feesUpsertWithoutSpp_billsInput
    connect?: spp_feesWhereUniqueInput
    update?: XOR<XOR<spp_feesUpdateToOneWithWhereWithoutSpp_billsInput, spp_feesUpdateWithoutSpp_billsInput>, spp_feesUncheckedUpdateWithoutSpp_billsInput>
  }

  export type payment_proofUncheckedUpdateOneWithoutSpp_billNestedInput = {
    create?: XOR<payment_proofCreateWithoutSpp_billInput, payment_proofUncheckedCreateWithoutSpp_billInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutSpp_billInput
    upsert?: payment_proofUpsertWithoutSpp_billInput
    disconnect?: payment_proofWhereInput | boolean
    delete?: payment_proofWhereInput | boolean
    connect?: payment_proofWhereUniqueInput
    update?: XOR<XOR<payment_proofUpdateToOneWithWhereWithoutSpp_billInput, payment_proofUpdateWithoutSpp_billInput>, payment_proofUncheckedUpdateWithoutSpp_billInput>
  }

  export type payment_typesCreateNestedOneWithoutInvoicesInput = {
    create?: XOR<payment_typesCreateWithoutInvoicesInput, payment_typesUncheckedCreateWithoutInvoicesInput>
    connectOrCreate?: payment_typesCreateOrConnectWithoutInvoicesInput
    connect?: payment_typesWhereUniqueInput
  }

  export type payment_proofCreateNestedOneWithoutInvoiceInput = {
    create?: XOR<payment_proofCreateWithoutInvoiceInput, payment_proofUncheckedCreateWithoutInvoiceInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutInvoiceInput
    connect?: payment_proofWhereUniqueInput
  }

  export type payment_historiesCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<payment_historiesCreateWithoutInvoiceInput, payment_historiesUncheckedCreateWithoutInvoiceInput> | payment_historiesCreateWithoutInvoiceInput[] | payment_historiesUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: payment_historiesCreateOrConnectWithoutInvoiceInput | payment_historiesCreateOrConnectWithoutInvoiceInput[]
    createMany?: payment_historiesCreateManyInvoiceInputEnvelope
    connect?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
  }

  export type virtual_accountCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<virtual_accountCreateWithoutInvoiceInput, virtual_accountUncheckedCreateWithoutInvoiceInput> | virtual_accountCreateWithoutInvoiceInput[] | virtual_accountUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: virtual_accountCreateOrConnectWithoutInvoiceInput | virtual_accountCreateOrConnectWithoutInvoiceInput[]
    createMany?: virtual_accountCreateManyInvoiceInputEnvelope
    connect?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
  }

  export type payment_proofUncheckedCreateNestedOneWithoutInvoiceInput = {
    create?: XOR<payment_proofCreateWithoutInvoiceInput, payment_proofUncheckedCreateWithoutInvoiceInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutInvoiceInput
    connect?: payment_proofWhereUniqueInput
  }

  export type payment_historiesUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<payment_historiesCreateWithoutInvoiceInput, payment_historiesUncheckedCreateWithoutInvoiceInput> | payment_historiesCreateWithoutInvoiceInput[] | payment_historiesUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: payment_historiesCreateOrConnectWithoutInvoiceInput | payment_historiesCreateOrConnectWithoutInvoiceInput[]
    createMany?: payment_historiesCreateManyInvoiceInputEnvelope
    connect?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
  }

  export type virtual_accountUncheckedCreateNestedManyWithoutInvoiceInput = {
    create?: XOR<virtual_accountCreateWithoutInvoiceInput, virtual_accountUncheckedCreateWithoutInvoiceInput> | virtual_accountCreateWithoutInvoiceInput[] | virtual_accountUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: virtual_accountCreateOrConnectWithoutInvoiceInput | virtual_accountCreateOrConnectWithoutInvoiceInput[]
    createMany?: virtual_accountCreateManyInvoiceInputEnvelope
    connect?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
  }

  export type EnumInvoiceStatusFieldUpdateOperationsInput = {
    set?: $Enums.InvoiceStatus
  }

  export type payment_typesUpdateOneWithoutInvoicesNestedInput = {
    create?: XOR<payment_typesCreateWithoutInvoicesInput, payment_typesUncheckedCreateWithoutInvoicesInput>
    connectOrCreate?: payment_typesCreateOrConnectWithoutInvoicesInput
    upsert?: payment_typesUpsertWithoutInvoicesInput
    disconnect?: payment_typesWhereInput | boolean
    delete?: payment_typesWhereInput | boolean
    connect?: payment_typesWhereUniqueInput
    update?: XOR<XOR<payment_typesUpdateToOneWithWhereWithoutInvoicesInput, payment_typesUpdateWithoutInvoicesInput>, payment_typesUncheckedUpdateWithoutInvoicesInput>
  }

  export type payment_proofUpdateOneWithoutInvoiceNestedInput = {
    create?: XOR<payment_proofCreateWithoutInvoiceInput, payment_proofUncheckedCreateWithoutInvoiceInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutInvoiceInput
    upsert?: payment_proofUpsertWithoutInvoiceInput
    disconnect?: payment_proofWhereInput | boolean
    delete?: payment_proofWhereInput | boolean
    connect?: payment_proofWhereUniqueInput
    update?: XOR<XOR<payment_proofUpdateToOneWithWhereWithoutInvoiceInput, payment_proofUpdateWithoutInvoiceInput>, payment_proofUncheckedUpdateWithoutInvoiceInput>
  }

  export type payment_historiesUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<payment_historiesCreateWithoutInvoiceInput, payment_historiesUncheckedCreateWithoutInvoiceInput> | payment_historiesCreateWithoutInvoiceInput[] | payment_historiesUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: payment_historiesCreateOrConnectWithoutInvoiceInput | payment_historiesCreateOrConnectWithoutInvoiceInput[]
    upsert?: payment_historiesUpsertWithWhereUniqueWithoutInvoiceInput | payment_historiesUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: payment_historiesCreateManyInvoiceInputEnvelope
    set?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    disconnect?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    delete?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    connect?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    update?: payment_historiesUpdateWithWhereUniqueWithoutInvoiceInput | payment_historiesUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: payment_historiesUpdateManyWithWhereWithoutInvoiceInput | payment_historiesUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: payment_historiesScalarWhereInput | payment_historiesScalarWhereInput[]
  }

  export type virtual_accountUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<virtual_accountCreateWithoutInvoiceInput, virtual_accountUncheckedCreateWithoutInvoiceInput> | virtual_accountCreateWithoutInvoiceInput[] | virtual_accountUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: virtual_accountCreateOrConnectWithoutInvoiceInput | virtual_accountCreateOrConnectWithoutInvoiceInput[]
    upsert?: virtual_accountUpsertWithWhereUniqueWithoutInvoiceInput | virtual_accountUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: virtual_accountCreateManyInvoiceInputEnvelope
    set?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    disconnect?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    delete?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    connect?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    update?: virtual_accountUpdateWithWhereUniqueWithoutInvoiceInput | virtual_accountUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: virtual_accountUpdateManyWithWhereWithoutInvoiceInput | virtual_accountUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: virtual_accountScalarWhereInput | virtual_accountScalarWhereInput[]
  }

  export type payment_proofUncheckedUpdateOneWithoutInvoiceNestedInput = {
    create?: XOR<payment_proofCreateWithoutInvoiceInput, payment_proofUncheckedCreateWithoutInvoiceInput>
    connectOrCreate?: payment_proofCreateOrConnectWithoutInvoiceInput
    upsert?: payment_proofUpsertWithoutInvoiceInput
    disconnect?: payment_proofWhereInput | boolean
    delete?: payment_proofWhereInput | boolean
    connect?: payment_proofWhereUniqueInput
    update?: XOR<XOR<payment_proofUpdateToOneWithWhereWithoutInvoiceInput, payment_proofUpdateWithoutInvoiceInput>, payment_proofUncheckedUpdateWithoutInvoiceInput>
  }

  export type payment_historiesUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<payment_historiesCreateWithoutInvoiceInput, payment_historiesUncheckedCreateWithoutInvoiceInput> | payment_historiesCreateWithoutInvoiceInput[] | payment_historiesUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: payment_historiesCreateOrConnectWithoutInvoiceInput | payment_historiesCreateOrConnectWithoutInvoiceInput[]
    upsert?: payment_historiesUpsertWithWhereUniqueWithoutInvoiceInput | payment_historiesUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: payment_historiesCreateManyInvoiceInputEnvelope
    set?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    disconnect?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    delete?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    connect?: payment_historiesWhereUniqueInput | payment_historiesWhereUniqueInput[]
    update?: payment_historiesUpdateWithWhereUniqueWithoutInvoiceInput | payment_historiesUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: payment_historiesUpdateManyWithWhereWithoutInvoiceInput | payment_historiesUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: payment_historiesScalarWhereInput | payment_historiesScalarWhereInput[]
  }

  export type virtual_accountUncheckedUpdateManyWithoutInvoiceNestedInput = {
    create?: XOR<virtual_accountCreateWithoutInvoiceInput, virtual_accountUncheckedCreateWithoutInvoiceInput> | virtual_accountCreateWithoutInvoiceInput[] | virtual_accountUncheckedCreateWithoutInvoiceInput[]
    connectOrCreate?: virtual_accountCreateOrConnectWithoutInvoiceInput | virtual_accountCreateOrConnectWithoutInvoiceInput[]
    upsert?: virtual_accountUpsertWithWhereUniqueWithoutInvoiceInput | virtual_accountUpsertWithWhereUniqueWithoutInvoiceInput[]
    createMany?: virtual_accountCreateManyInvoiceInputEnvelope
    set?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    disconnect?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    delete?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    connect?: virtual_accountWhereUniqueInput | virtual_accountWhereUniqueInput[]
    update?: virtual_accountUpdateWithWhereUniqueWithoutInvoiceInput | virtual_accountUpdateWithWhereUniqueWithoutInvoiceInput[]
    updateMany?: virtual_accountUpdateManyWithWhereWithoutInvoiceInput | virtual_accountUpdateManyWithWhereWithoutInvoiceInput[]
    deleteMany?: virtual_accountScalarWhereInput | virtual_accountScalarWhereInput[]
  }

  export type invoicesCreateNestedOneWithoutPayment_proofInput = {
    create?: XOR<invoicesCreateWithoutPayment_proofInput, invoicesUncheckedCreateWithoutPayment_proofInput>
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_proofInput
    connect?: invoicesWhereUniqueInput
  }

  export type spp_billsCreateNestedOneWithoutPayment_proofInput = {
    create?: XOR<spp_billsCreateWithoutPayment_proofInput, spp_billsUncheckedCreateWithoutPayment_proofInput>
    connectOrCreate?: spp_billsCreateOrConnectWithoutPayment_proofInput
    connect?: spp_billsWhereUniqueInput
  }

  export type NullableEnumPaymentMethodFieldUpdateOperationsInput = {
    set?: $Enums.PaymentMethod | null
  }

  export type invoicesUpdateOneWithoutPayment_proofNestedInput = {
    create?: XOR<invoicesCreateWithoutPayment_proofInput, invoicesUncheckedCreateWithoutPayment_proofInput>
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_proofInput
    upsert?: invoicesUpsertWithoutPayment_proofInput
    disconnect?: invoicesWhereInput | boolean
    delete?: invoicesWhereInput | boolean
    connect?: invoicesWhereUniqueInput
    update?: XOR<XOR<invoicesUpdateToOneWithWhereWithoutPayment_proofInput, invoicesUpdateWithoutPayment_proofInput>, invoicesUncheckedUpdateWithoutPayment_proofInput>
  }

  export type spp_billsUpdateOneWithoutPayment_proofNestedInput = {
    create?: XOR<spp_billsCreateWithoutPayment_proofInput, spp_billsUncheckedCreateWithoutPayment_proofInput>
    connectOrCreate?: spp_billsCreateOrConnectWithoutPayment_proofInput
    upsert?: spp_billsUpsertWithoutPayment_proofInput
    disconnect?: spp_billsWhereInput | boolean
    delete?: spp_billsWhereInput | boolean
    connect?: spp_billsWhereUniqueInput
    update?: XOR<XOR<spp_billsUpdateToOneWithWhereWithoutPayment_proofInput, spp_billsUpdateWithoutPayment_proofInput>, spp_billsUncheckedUpdateWithoutPayment_proofInput>
  }

  export type invoicesCreateNestedOneWithoutPayment_historiesInput = {
    create?: XOR<invoicesCreateWithoutPayment_historiesInput, invoicesUncheckedCreateWithoutPayment_historiesInput>
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_historiesInput
    connect?: invoicesWhereUniqueInput
  }

  export type invoicesUpdateOneRequiredWithoutPayment_historiesNestedInput = {
    create?: XOR<invoicesCreateWithoutPayment_historiesInput, invoicesUncheckedCreateWithoutPayment_historiesInput>
    connectOrCreate?: invoicesCreateOrConnectWithoutPayment_historiesInput
    upsert?: invoicesUpsertWithoutPayment_historiesInput
    connect?: invoicesWhereUniqueInput
    update?: XOR<XOR<invoicesUpdateToOneWithWhereWithoutPayment_historiesInput, invoicesUpdateWithoutPayment_historiesInput>, invoicesUncheckedUpdateWithoutPayment_historiesInput>
  }

  export type invoicesCreateNestedOneWithoutVirtual_accountInput = {
    create?: XOR<invoicesCreateWithoutVirtual_accountInput, invoicesUncheckedCreateWithoutVirtual_accountInput>
    connectOrCreate?: invoicesCreateOrConnectWithoutVirtual_accountInput
    connect?: invoicesWhereUniqueInput
  }

  export type invoicesUpdateOneRequiredWithoutVirtual_accountNestedInput = {
    create?: XOR<invoicesCreateWithoutVirtual_accountInput, invoicesUncheckedCreateWithoutVirtual_accountInput>
    connectOrCreate?: invoicesCreateOrConnectWithoutVirtual_accountInput
    upsert?: invoicesUpsertWithoutVirtual_accountInput
    connect?: invoicesWhereUniqueInput
    update?: XOR<XOR<invoicesUpdateToOneWithWhereWithoutVirtual_accountInput, invoicesUpdateWithoutVirtual_accountInput>, invoicesUncheckedUpdateWithoutVirtual_accountInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTypeEnum | EnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel> | $Enums.PaymentTypeEnum | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumPaymentTypeEnumNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentTypeEnum | EnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentTypeEnum[] | ListEnumPaymentTypeEnumFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentTypeEnumNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentTypeEnum | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel>
    _max?: NestedEnumPaymentTypeEnumNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumSppFeeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SppFeeStatus | EnumSppFeeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppFeeStatusFilter<$PrismaModel> | $Enums.SppFeeStatus
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumSppFeeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SppFeeStatus | EnumSppFeeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppFeeStatus[] | ListEnumSppFeeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppFeeStatusWithAggregatesFilter<$PrismaModel> | $Enums.SppFeeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSppFeeStatusFilter<$PrismaModel>
    _max?: NestedEnumSppFeeStatusFilter<$PrismaModel>
  }

  export type NestedEnumSppBillStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SppBillStatus | EnumSppBillStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppBillStatusFilter<$PrismaModel> | $Enums.SppBillStatus
  }

  export type NestedEnumSppBillStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SppBillStatus | EnumSppBillStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SppBillStatus[] | ListEnumSppBillStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSppBillStatusWithAggregatesFilter<$PrismaModel> | $Enums.SppBillStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSppBillStatusFilter<$PrismaModel>
    _max?: NestedEnumSppBillStatusFilter<$PrismaModel>
  }

  export type NestedEnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | EnumInvoiceStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InvoiceStatus[] | ListEnumInvoiceStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInvoiceStatusFilter<$PrismaModel>
    _max?: NestedEnumInvoiceStatusFilter<$PrismaModel>
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumPaymentMethodNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentMethodNullableFilter<$PrismaModel> | $Enums.PaymentMethod | null
  }

  export type NestedEnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel> | null
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel> | null
    not?: NestedEnumPaymentMethodNullableWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumPaymentMethodNullableFilter<$PrismaModel>
    _max?: NestedEnumPaymentMethodNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type invoicesCreateWithoutPayment_typeInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_proof?: payment_proofCreateNestedOneWithoutInvoiceInput
    payment_histories?: payment_historiesCreateNestedManyWithoutInvoiceInput
    virtual_account?: virtual_accountCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesUncheckedCreateWithoutPayment_typeInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_proof?: payment_proofUncheckedCreateNestedOneWithoutInvoiceInput
    payment_histories?: payment_historiesUncheckedCreateNestedManyWithoutInvoiceInput
    virtual_account?: virtual_accountUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesCreateOrConnectWithoutPayment_typeInput = {
    where: invoicesWhereUniqueInput
    create: XOR<invoicesCreateWithoutPayment_typeInput, invoicesUncheckedCreateWithoutPayment_typeInput>
  }

  export type invoicesCreateManyPayment_typeInputEnvelope = {
    data: invoicesCreateManyPayment_typeInput | invoicesCreateManyPayment_typeInput[]
    skipDuplicates?: boolean
  }

  export type invoicesUpsertWithWhereUniqueWithoutPayment_typeInput = {
    where: invoicesWhereUniqueInput
    update: XOR<invoicesUpdateWithoutPayment_typeInput, invoicesUncheckedUpdateWithoutPayment_typeInput>
    create: XOR<invoicesCreateWithoutPayment_typeInput, invoicesUncheckedCreateWithoutPayment_typeInput>
  }

  export type invoicesUpdateWithWhereUniqueWithoutPayment_typeInput = {
    where: invoicesWhereUniqueInput
    data: XOR<invoicesUpdateWithoutPayment_typeInput, invoicesUncheckedUpdateWithoutPayment_typeInput>
  }

  export type invoicesUpdateManyWithWhereWithoutPayment_typeInput = {
    where: invoicesScalarWhereInput
    data: XOR<invoicesUpdateManyMutationInput, invoicesUncheckedUpdateManyWithoutPayment_typeInput>
  }

  export type invoicesScalarWhereInput = {
    AND?: invoicesScalarWhereInput | invoicesScalarWhereInput[]
    OR?: invoicesScalarWhereInput[]
    NOT?: invoicesScalarWhereInput | invoicesScalarWhereInput[]
    id?: UuidFilter<"invoices"> | string
    invoice_number?: StringFilter<"invoices"> | string
    school_id?: UuidFilter<"invoices"> | string
    student_id?: UuidFilter<"invoices"> | string
    issue_date?: DateTimeFilter<"invoices"> | Date | string
    due_date?: DateTimeNullableFilter<"invoices"> | Date | string | null
    status?: EnumInvoiceStatusFilter<"invoices"> | $Enums.InvoiceStatus
    paid_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    transaction_ref?: StringNullableFilter<"invoices"> | string | null
    total_amount?: IntFilter<"invoices"> | number
    payment_type_id?: UuidNullableFilter<"invoices"> | string | null
    description?: StringNullableFilter<"invoices"> | string | null
    created_at?: DateTimeFilter<"invoices"> | Date | string
    created_by?: StringNullableFilter<"invoices"> | string | null
    updated_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    updated_by?: StringNullableFilter<"invoices"> | string | null
    deleted_at?: DateTimeNullableFilter<"invoices"> | Date | string | null
    deleted_by?: StringNullableFilter<"invoices"> | string | null
  }

  export type spp_billsCreateWithoutSpp_feeInput = {
    id?: string
    student_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    payment_proof?: payment_proofCreateNestedOneWithoutSpp_billInput
  }

  export type spp_billsUncheckedCreateWithoutSpp_feeInput = {
    id?: string
    student_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    payment_proof?: payment_proofUncheckedCreateNestedOneWithoutSpp_billInput
  }

  export type spp_billsCreateOrConnectWithoutSpp_feeInput = {
    where: spp_billsWhereUniqueInput
    create: XOR<spp_billsCreateWithoutSpp_feeInput, spp_billsUncheckedCreateWithoutSpp_feeInput>
  }

  export type spp_billsCreateManySpp_feeInputEnvelope = {
    data: spp_billsCreateManySpp_feeInput | spp_billsCreateManySpp_feeInput[]
    skipDuplicates?: boolean
  }

  export type spp_billsUpsertWithWhereUniqueWithoutSpp_feeInput = {
    where: spp_billsWhereUniqueInput
    update: XOR<spp_billsUpdateWithoutSpp_feeInput, spp_billsUncheckedUpdateWithoutSpp_feeInput>
    create: XOR<spp_billsCreateWithoutSpp_feeInput, spp_billsUncheckedCreateWithoutSpp_feeInput>
  }

  export type spp_billsUpdateWithWhereUniqueWithoutSpp_feeInput = {
    where: spp_billsWhereUniqueInput
    data: XOR<spp_billsUpdateWithoutSpp_feeInput, spp_billsUncheckedUpdateWithoutSpp_feeInput>
  }

  export type spp_billsUpdateManyWithWhereWithoutSpp_feeInput = {
    where: spp_billsScalarWhereInput
    data: XOR<spp_billsUpdateManyMutationInput, spp_billsUncheckedUpdateManyWithoutSpp_feeInput>
  }

  export type spp_billsScalarWhereInput = {
    AND?: spp_billsScalarWhereInput | spp_billsScalarWhereInput[]
    OR?: spp_billsScalarWhereInput[]
    NOT?: spp_billsScalarWhereInput | spp_billsScalarWhereInput[]
    id?: UuidFilter<"spp_bills"> | string
    student_id?: StringFilter<"spp_bills"> | string
    spp_fee_id?: UuidFilter<"spp_bills"> | string
    month?: IntFilter<"spp_bills"> | number
    year?: IntFilter<"spp_bills"> | number
    amount_due?: IntFilter<"spp_bills"> | number
    due_date?: DateTimeFilter<"spp_bills"> | Date | string
    status?: EnumSppBillStatusFilter<"spp_bills"> | $Enums.SppBillStatus
    paid_at?: DateTimeNullableFilter<"spp_bills"> | Date | string | null
    created_at?: DateTimeFilter<"spp_bills"> | Date | string
    created_by?: StringNullableFilter<"spp_bills"> | string | null
    updated_at?: DateTimeNullableFilter<"spp_bills"> | Date | string | null
    updated_by?: StringNullableFilter<"spp_bills"> | string | null
  }

  export type payment_proofCreateWithoutSpp_billInput = {
    id?: string
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
    invoice?: invoicesCreateNestedOneWithoutPayment_proofInput
  }

  export type payment_proofUncheckedCreateWithoutSpp_billInput = {
    id?: string
    invoice_id?: string | null
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
  }

  export type payment_proofCreateOrConnectWithoutSpp_billInput = {
    where: payment_proofWhereUniqueInput
    create: XOR<payment_proofCreateWithoutSpp_billInput, payment_proofUncheckedCreateWithoutSpp_billInput>
  }

  export type spp_feesCreateWithoutSpp_billsInput = {
    id?: string
    school_id: string
    academic_year: string
    program_study?: string | null
    grade: number
    fee: number
    status: $Enums.SppFeeStatus
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type spp_feesUncheckedCreateWithoutSpp_billsInput = {
    id?: string
    school_id: string
    academic_year: string
    program_study?: string | null
    grade: number
    fee: number
    status: $Enums.SppFeeStatus
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type spp_feesCreateOrConnectWithoutSpp_billsInput = {
    where: spp_feesWhereUniqueInput
    create: XOR<spp_feesCreateWithoutSpp_billsInput, spp_feesUncheckedCreateWithoutSpp_billsInput>
  }

  export type payment_proofUpsertWithoutSpp_billInput = {
    update: XOR<payment_proofUpdateWithoutSpp_billInput, payment_proofUncheckedUpdateWithoutSpp_billInput>
    create: XOR<payment_proofCreateWithoutSpp_billInput, payment_proofUncheckedCreateWithoutSpp_billInput>
    where?: payment_proofWhereInput
  }

  export type payment_proofUpdateToOneWithWhereWithoutSpp_billInput = {
    where?: payment_proofWhereInput
    data: XOR<payment_proofUpdateWithoutSpp_billInput, payment_proofUncheckedUpdateWithoutSpp_billInput>
  }

  export type payment_proofUpdateWithoutSpp_billInput = {
    id?: StringFieldUpdateOperationsInput | string
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    invoice?: invoicesUpdateOneWithoutPayment_proofNestedInput
  }

  export type payment_proofUncheckedUpdateWithoutSpp_billInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_id?: NullableStringFieldUpdateOperationsInput | string | null
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_feesUpsertWithoutSpp_billsInput = {
    update: XOR<spp_feesUpdateWithoutSpp_billsInput, spp_feesUncheckedUpdateWithoutSpp_billsInput>
    create: XOR<spp_feesCreateWithoutSpp_billsInput, spp_feesUncheckedCreateWithoutSpp_billsInput>
    where?: spp_feesWhereInput
  }

  export type spp_feesUpdateToOneWithWhereWithoutSpp_billsInput = {
    where?: spp_feesWhereInput
    data: XOR<spp_feesUpdateWithoutSpp_billsInput, spp_feesUncheckedUpdateWithoutSpp_billsInput>
  }

  export type spp_feesUpdateWithoutSpp_billsInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    academic_year?: StringFieldUpdateOperationsInput | string
    program_study?: NullableStringFieldUpdateOperationsInput | string | null
    grade?: IntFieldUpdateOperationsInput | number
    fee?: IntFieldUpdateOperationsInput | number
    status?: EnumSppFeeStatusFieldUpdateOperationsInput | $Enums.SppFeeStatus
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_feesUncheckedUpdateWithoutSpp_billsInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    academic_year?: StringFieldUpdateOperationsInput | string
    program_study?: NullableStringFieldUpdateOperationsInput | string | null
    grade?: IntFieldUpdateOperationsInput | number
    fee?: IntFieldUpdateOperationsInput | number
    status?: EnumSppFeeStatusFieldUpdateOperationsInput | $Enums.SppFeeStatus
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_typesCreateWithoutInvoicesInput = {
    id?: string
    school_id: string
    title: string
    description: string
    type?: $Enums.PaymentTypeEnum | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type payment_typesUncheckedCreateWithoutInvoicesInput = {
    id?: string
    school_id: string
    title: string
    description: string
    type?: $Enums.PaymentTypeEnum | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type payment_typesCreateOrConnectWithoutInvoicesInput = {
    where: payment_typesWhereUniqueInput
    create: XOR<payment_typesCreateWithoutInvoicesInput, payment_typesUncheckedCreateWithoutInvoicesInput>
  }

  export type payment_proofCreateWithoutInvoiceInput = {
    id?: string
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
    spp_bill?: spp_billsCreateNestedOneWithoutPayment_proofInput
  }

  export type payment_proofUncheckedCreateWithoutInvoiceInput = {
    id?: string
    spp_bill_id?: string | null
    payment_date: Date | string
    payment_method?: $Enums.PaymentMethod | null
    payment_proof?: string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: Date | string
    created_by?: string | null
  }

  export type payment_proofCreateOrConnectWithoutInvoiceInput = {
    where: payment_proofWhereUniqueInput
    create: XOR<payment_proofCreateWithoutInvoiceInput, payment_proofUncheckedCreateWithoutInvoiceInput>
  }

  export type payment_historiesCreateWithoutInvoiceInput = {
    created_at?: Date | string
    title: string
    description?: string | null
  }

  export type payment_historiesUncheckedCreateWithoutInvoiceInput = {
    id?: number
    created_at?: Date | string
    title: string
    description?: string | null
  }

  export type payment_historiesCreateOrConnectWithoutInvoiceInput = {
    where: payment_historiesWhereUniqueInput
    create: XOR<payment_historiesCreateWithoutInvoiceInput, payment_historiesUncheckedCreateWithoutInvoiceInput>
  }

  export type payment_historiesCreateManyInvoiceInputEnvelope = {
    data: payment_historiesCreateManyInvoiceInput | payment_historiesCreateManyInvoiceInput[]
    skipDuplicates?: boolean
  }

  export type virtual_accountCreateWithoutInvoiceInput = {
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date | string
    payment_amount?: string | null
    student_id: string
    status?: string
    references_number?: string | null
    datetime_payment?: Date | string | null
    created_at?: Date | string
  }

  export type virtual_accountUncheckedCreateWithoutInvoiceInput = {
    id?: number
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date | string
    payment_amount?: string | null
    student_id: string
    status?: string
    references_number?: string | null
    datetime_payment?: Date | string | null
    created_at?: Date | string
  }

  export type virtual_accountCreateOrConnectWithoutInvoiceInput = {
    where: virtual_accountWhereUniqueInput
    create: XOR<virtual_accountCreateWithoutInvoiceInput, virtual_accountUncheckedCreateWithoutInvoiceInput>
  }

  export type virtual_accountCreateManyInvoiceInputEnvelope = {
    data: virtual_accountCreateManyInvoiceInput | virtual_accountCreateManyInvoiceInput[]
    skipDuplicates?: boolean
  }

  export type payment_typesUpsertWithoutInvoicesInput = {
    update: XOR<payment_typesUpdateWithoutInvoicesInput, payment_typesUncheckedUpdateWithoutInvoicesInput>
    create: XOR<payment_typesCreateWithoutInvoicesInput, payment_typesUncheckedCreateWithoutInvoicesInput>
    where?: payment_typesWhereInput
  }

  export type payment_typesUpdateToOneWithWhereWithoutInvoicesInput = {
    where?: payment_typesWhereInput
    data: XOR<payment_typesUpdateWithoutInvoicesInput, payment_typesUncheckedUpdateWithoutInvoicesInput>
  }

  export type payment_typesUpdateWithoutInvoicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumPaymentTypeEnumFieldUpdateOperationsInput | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_typesUncheckedUpdateWithoutInvoicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumPaymentTypeEnumFieldUpdateOperationsInput | $Enums.PaymentTypeEnum | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_proofUpsertWithoutInvoiceInput = {
    update: XOR<payment_proofUpdateWithoutInvoiceInput, payment_proofUncheckedUpdateWithoutInvoiceInput>
    create: XOR<payment_proofCreateWithoutInvoiceInput, payment_proofUncheckedCreateWithoutInvoiceInput>
    where?: payment_proofWhereInput
  }

  export type payment_proofUpdateToOneWithWhereWithoutInvoiceInput = {
    where?: payment_proofWhereInput
    data: XOR<payment_proofUpdateWithoutInvoiceInput, payment_proofUncheckedUpdateWithoutInvoiceInput>
  }

  export type payment_proofUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    spp_bill?: spp_billsUpdateOneWithoutPayment_proofNestedInput
  }

  export type payment_proofUncheckedUpdateWithoutInvoiceInput = {
    id?: StringFieldUpdateOperationsInput | string
    spp_bill_id?: NullableStringFieldUpdateOperationsInput | string | null
    payment_date?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_method?: NullableEnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod | null
    payment_proof?: NullableStringFieldUpdateOperationsInput | string | null
    payment_info?: NullableJsonNullValueInput | InputJsonValue
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: payment_historiesWhereUniqueInput
    update: XOR<payment_historiesUpdateWithoutInvoiceInput, payment_historiesUncheckedUpdateWithoutInvoiceInput>
    create: XOR<payment_historiesCreateWithoutInvoiceInput, payment_historiesUncheckedCreateWithoutInvoiceInput>
  }

  export type payment_historiesUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: payment_historiesWhereUniqueInput
    data: XOR<payment_historiesUpdateWithoutInvoiceInput, payment_historiesUncheckedUpdateWithoutInvoiceInput>
  }

  export type payment_historiesUpdateManyWithWhereWithoutInvoiceInput = {
    where: payment_historiesScalarWhereInput
    data: XOR<payment_historiesUpdateManyMutationInput, payment_historiesUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type payment_historiesScalarWhereInput = {
    AND?: payment_historiesScalarWhereInput | payment_historiesScalarWhereInput[]
    OR?: payment_historiesScalarWhereInput[]
    NOT?: payment_historiesScalarWhereInput | payment_historiesScalarWhereInput[]
    id?: IntFilter<"payment_histories"> | number
    invoice_id?: UuidFilter<"payment_histories"> | string
    created_at?: DateTimeFilter<"payment_histories"> | Date | string
    title?: StringFilter<"payment_histories"> | string
    description?: StringNullableFilter<"payment_histories"> | string | null
  }

  export type virtual_accountUpsertWithWhereUniqueWithoutInvoiceInput = {
    where: virtual_accountWhereUniqueInput
    update: XOR<virtual_accountUpdateWithoutInvoiceInput, virtual_accountUncheckedUpdateWithoutInvoiceInput>
    create: XOR<virtual_accountCreateWithoutInvoiceInput, virtual_accountUncheckedCreateWithoutInvoiceInput>
  }

  export type virtual_accountUpdateWithWhereUniqueWithoutInvoiceInput = {
    where: virtual_accountWhereUniqueInput
    data: XOR<virtual_accountUpdateWithoutInvoiceInput, virtual_accountUncheckedUpdateWithoutInvoiceInput>
  }

  export type virtual_accountUpdateManyWithWhereWithoutInvoiceInput = {
    where: virtual_accountScalarWhereInput
    data: XOR<virtual_accountUpdateManyMutationInput, virtual_accountUncheckedUpdateManyWithoutInvoiceInput>
  }

  export type virtual_accountScalarWhereInput = {
    AND?: virtual_accountScalarWhereInput | virtual_accountScalarWhereInput[]
    OR?: virtual_accountScalarWhereInput[]
    NOT?: virtual_accountScalarWhereInput | virtual_accountScalarWhereInput[]
    id?: IntFilter<"virtual_account"> | number
    order_id?: StringFilter<"virtual_account"> | string
    billing_type?: StringFilter<"virtual_account"> | string
    client_id?: StringFilter<"virtual_account"> | string
    customer_name?: StringFilter<"virtual_account"> | string
    customer_phone?: StringFilter<"virtual_account"> | string
    customer_email?: StringFilter<"virtual_account"> | string
    description?: StringFilter<"virtual_account"> | string
    trx_amount?: StringFilter<"virtual_account"> | string
    trx_id?: StringFilter<"virtual_account"> | string
    type?: StringFilter<"virtual_account"> | string
    va_number?: StringFilter<"virtual_account"> | string
    datetime_expired?: DateTimeFilter<"virtual_account"> | Date | string
    payment_amount?: StringNullableFilter<"virtual_account"> | string | null
    student_id?: StringFilter<"virtual_account"> | string
    status?: StringFilter<"virtual_account"> | string
    references_number?: StringNullableFilter<"virtual_account"> | string | null
    datetime_payment?: DateTimeNullableFilter<"virtual_account"> | Date | string | null
    created_at?: DateTimeFilter<"virtual_account"> | Date | string
  }

  export type invoicesCreateWithoutPayment_proofInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_type?: payment_typesCreateNestedOneWithoutInvoicesInput
    payment_histories?: payment_historiesCreateNestedManyWithoutInvoiceInput
    virtual_account?: virtual_accountCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesUncheckedCreateWithoutPayment_proofInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    payment_type_id?: string | null
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_histories?: payment_historiesUncheckedCreateNestedManyWithoutInvoiceInput
    virtual_account?: virtual_accountUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesCreateOrConnectWithoutPayment_proofInput = {
    where: invoicesWhereUniqueInput
    create: XOR<invoicesCreateWithoutPayment_proofInput, invoicesUncheckedCreateWithoutPayment_proofInput>
  }

  export type spp_billsCreateWithoutPayment_proofInput = {
    id?: string
    student_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    spp_fee: spp_feesCreateNestedOneWithoutSpp_billsInput
  }

  export type spp_billsUncheckedCreateWithoutPayment_proofInput = {
    id?: string
    student_id: string
    spp_fee_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
  }

  export type spp_billsCreateOrConnectWithoutPayment_proofInput = {
    where: spp_billsWhereUniqueInput
    create: XOR<spp_billsCreateWithoutPayment_proofInput, spp_billsUncheckedCreateWithoutPayment_proofInput>
  }

  export type invoicesUpsertWithoutPayment_proofInput = {
    update: XOR<invoicesUpdateWithoutPayment_proofInput, invoicesUncheckedUpdateWithoutPayment_proofInput>
    create: XOR<invoicesCreateWithoutPayment_proofInput, invoicesUncheckedCreateWithoutPayment_proofInput>
    where?: invoicesWhereInput
  }

  export type invoicesUpdateToOneWithWhereWithoutPayment_proofInput = {
    where?: invoicesWhereInput
    data: XOR<invoicesUpdateWithoutPayment_proofInput, invoicesUncheckedUpdateWithoutPayment_proofInput>
  }

  export type invoicesUpdateWithoutPayment_proofInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_type?: payment_typesUpdateOneWithoutInvoicesNestedInput
    payment_histories?: payment_historiesUpdateManyWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesUncheckedUpdateWithoutPayment_proofInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    payment_type_id?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_histories?: payment_historiesUncheckedUpdateManyWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type spp_billsUpsertWithoutPayment_proofInput = {
    update: XOR<spp_billsUpdateWithoutPayment_proofInput, spp_billsUncheckedUpdateWithoutPayment_proofInput>
    create: XOR<spp_billsCreateWithoutPayment_proofInput, spp_billsUncheckedCreateWithoutPayment_proofInput>
    where?: spp_billsWhereInput
  }

  export type spp_billsUpdateToOneWithWhereWithoutPayment_proofInput = {
    where?: spp_billsWhereInput
    data: XOR<spp_billsUpdateWithoutPayment_proofInput, spp_billsUncheckedUpdateWithoutPayment_proofInput>
  }

  export type spp_billsUpdateWithoutPayment_proofInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    spp_fee?: spp_feesUpdateOneRequiredWithoutSpp_billsNestedInput
  }

  export type spp_billsUncheckedUpdateWithoutPayment_proofInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    spp_fee_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type invoicesCreateWithoutPayment_historiesInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_type?: payment_typesCreateNestedOneWithoutInvoicesInput
    payment_proof?: payment_proofCreateNestedOneWithoutInvoiceInput
    virtual_account?: virtual_accountCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesUncheckedCreateWithoutPayment_historiesInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    payment_type_id?: string | null
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_proof?: payment_proofUncheckedCreateNestedOneWithoutInvoiceInput
    virtual_account?: virtual_accountUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesCreateOrConnectWithoutPayment_historiesInput = {
    where: invoicesWhereUniqueInput
    create: XOR<invoicesCreateWithoutPayment_historiesInput, invoicesUncheckedCreateWithoutPayment_historiesInput>
  }

  export type invoicesUpsertWithoutPayment_historiesInput = {
    update: XOR<invoicesUpdateWithoutPayment_historiesInput, invoicesUncheckedUpdateWithoutPayment_historiesInput>
    create: XOR<invoicesCreateWithoutPayment_historiesInput, invoicesUncheckedCreateWithoutPayment_historiesInput>
    where?: invoicesWhereInput
  }

  export type invoicesUpdateToOneWithWhereWithoutPayment_historiesInput = {
    where?: invoicesWhereInput
    data: XOR<invoicesUpdateWithoutPayment_historiesInput, invoicesUncheckedUpdateWithoutPayment_historiesInput>
  }

  export type invoicesUpdateWithoutPayment_historiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_type?: payment_typesUpdateOneWithoutInvoicesNestedInput
    payment_proof?: payment_proofUpdateOneWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesUncheckedUpdateWithoutPayment_historiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    payment_type_id?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUncheckedUpdateOneWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesCreateWithoutVirtual_accountInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_type?: payment_typesCreateNestedOneWithoutInvoicesInput
    payment_proof?: payment_proofCreateNestedOneWithoutInvoiceInput
    payment_histories?: payment_historiesCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesUncheckedCreateWithoutVirtual_accountInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    payment_type_id?: string | null
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
    payment_proof?: payment_proofUncheckedCreateNestedOneWithoutInvoiceInput
    payment_histories?: payment_historiesUncheckedCreateNestedManyWithoutInvoiceInput
  }

  export type invoicesCreateOrConnectWithoutVirtual_accountInput = {
    where: invoicesWhereUniqueInput
    create: XOR<invoicesCreateWithoutVirtual_accountInput, invoicesUncheckedCreateWithoutVirtual_accountInput>
  }

  export type invoicesUpsertWithoutVirtual_accountInput = {
    update: XOR<invoicesUpdateWithoutVirtual_accountInput, invoicesUncheckedUpdateWithoutVirtual_accountInput>
    create: XOR<invoicesCreateWithoutVirtual_accountInput, invoicesUncheckedCreateWithoutVirtual_accountInput>
    where?: invoicesWhereInput
  }

  export type invoicesUpdateToOneWithWhereWithoutVirtual_accountInput = {
    where?: invoicesWhereInput
    data: XOR<invoicesUpdateWithoutVirtual_accountInput, invoicesUncheckedUpdateWithoutVirtual_accountInput>
  }

  export type invoicesUpdateWithoutVirtual_accountInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_type?: payment_typesUpdateOneWithoutInvoicesNestedInput
    payment_proof?: payment_proofUpdateOneWithoutInvoiceNestedInput
    payment_histories?: payment_historiesUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesUncheckedUpdateWithoutVirtual_accountInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    payment_type_id?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUncheckedUpdateOneWithoutInvoiceNestedInput
    payment_histories?: payment_historiesUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesCreateManyPayment_typeInput = {
    id?: string
    invoice_number: string
    school_id: string
    student_id: string
    issue_date: Date | string
    due_date?: Date | string | null
    status?: $Enums.InvoiceStatus
    paid_at?: Date | string | null
    transaction_ref?: string | null
    total_amount: number
    description?: string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
    deleted_at?: Date | string | null
    deleted_by?: string | null
  }

  export type invoicesUpdateWithoutPayment_typeInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUpdateOneWithoutInvoiceNestedInput
    payment_histories?: payment_historiesUpdateManyWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesUncheckedUpdateWithoutPayment_typeInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUncheckedUpdateOneWithoutInvoiceNestedInput
    payment_histories?: payment_historiesUncheckedUpdateManyWithoutInvoiceNestedInput
    virtual_account?: virtual_accountUncheckedUpdateManyWithoutInvoiceNestedInput
  }

  export type invoicesUncheckedUpdateManyWithoutPayment_typeInput = {
    id?: StringFieldUpdateOperationsInput | string
    invoice_number?: StringFieldUpdateOperationsInput | string
    school_id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    issue_date?: DateTimeFieldUpdateOperationsInput | Date | string
    due_date?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    status?: EnumInvoiceStatusFieldUpdateOperationsInput | $Enums.InvoiceStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    transaction_ref?: NullableStringFieldUpdateOperationsInput | string | null
    total_amount?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    deleted_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    deleted_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type spp_billsCreateManySpp_feeInput = {
    id?: string
    student_id: string
    month: number
    year: number
    amount_due: number
    due_date: Date | string
    status: $Enums.SppBillStatus
    paid_at?: Date | string | null
    created_at?: Date | string
    created_by?: string | null
    updated_at?: Date | string | null
    updated_by?: string | null
  }

  export type spp_billsUpdateWithoutSpp_feeInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUpdateOneWithoutSpp_billNestedInput
  }

  export type spp_billsUncheckedUpdateWithoutSpp_feeInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
    payment_proof?: payment_proofUncheckedUpdateOneWithoutSpp_billNestedInput
  }

  export type spp_billsUncheckedUpdateManyWithoutSpp_feeInput = {
    id?: StringFieldUpdateOperationsInput | string
    student_id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    amount_due?: IntFieldUpdateOperationsInput | number
    due_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumSppBillStatusFieldUpdateOperationsInput | $Enums.SppBillStatus
    paid_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: NullableStringFieldUpdateOperationsInput | string | null
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    updated_by?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesCreateManyInvoiceInput = {
    id?: number
    created_at?: Date | string
    title: string
    description?: string | null
  }

  export type virtual_accountCreateManyInvoiceInput = {
    id?: number
    billing_type: string
    client_id: string
    customer_name: string
    customer_phone: string
    customer_email: string
    description: string
    trx_amount: string
    trx_id: string
    type: string
    va_number: string
    datetime_expired: Date | string
    payment_amount?: string | null
    student_id: string
    status?: string
    references_number?: string | null
    datetime_payment?: Date | string | null
    created_at?: Date | string
  }

  export type payment_historiesUpdateWithoutInvoiceInput = {
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesUncheckedUpdateWithoutInvoiceInput = {
    id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type payment_historiesUncheckedUpdateManyWithoutInvoiceInput = {
    id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type virtual_accountUpdateWithoutInvoiceInput = {
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type virtual_accountUncheckedUpdateWithoutInvoiceInput = {
    id?: IntFieldUpdateOperationsInput | number
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type virtual_accountUncheckedUpdateManyWithoutInvoiceInput = {
    id?: IntFieldUpdateOperationsInput | number
    billing_type?: StringFieldUpdateOperationsInput | string
    client_id?: StringFieldUpdateOperationsInput | string
    customer_name?: StringFieldUpdateOperationsInput | string
    customer_phone?: StringFieldUpdateOperationsInput | string
    customer_email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    trx_amount?: StringFieldUpdateOperationsInput | string
    trx_id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    va_number?: StringFieldUpdateOperationsInput | string
    datetime_expired?: DateTimeFieldUpdateOperationsInput | Date | string
    payment_amount?: NullableStringFieldUpdateOperationsInput | string | null
    student_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    references_number?: NullableStringFieldUpdateOperationsInput | string | null
    datetime_payment?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}