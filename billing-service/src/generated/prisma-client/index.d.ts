
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Plan
 * 
 */
export type Plan = $Result.DefaultSelection<Prisma.$PlanPayload>
/**
 * Model PaddleWebhookEvent
 * 
 */
export type PaddleWebhookEvent = $Result.DefaultSelection<Prisma.$PaddleWebhookEventPayload>
/**
 * Model Subscription
 * 
 */
export type Subscription = $Result.DefaultSelection<Prisma.$SubscriptionPayload>
/**
 * Model UsageCounter
 * 
 */
export type UsageCounter = $Result.DefaultSelection<Prisma.$UsageCounterPayload>
/**
 * Model UsageTopup
 * 
 */
export type UsageTopup = $Result.DefaultSelection<Prisma.$UsageTopupPayload>
/**
 * Model KafkaEvent
 * 
 */
export type KafkaEvent = $Result.DefaultSelection<Prisma.$KafkaEventPayload>
/**
 * Model JobLock
 * 
 */
export type JobLock = $Result.DefaultSelection<Prisma.$JobLockPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const PlanTier: {
  FREE: 'FREE',
  STARTER: 'STARTER',
  PRO: 'PRO',
  PRO_PLUS: 'PRO_PLUS'
};

export type PlanTier = (typeof PlanTier)[keyof typeof PlanTier]


export const SubscriptionStatus: {
  ACTIVE: 'ACTIVE',
  EXPIRED: 'EXPIRED',
  CANCELED: 'CANCELED',
  PAST_DUE: 'PAST_DUE'
};

export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus]


export const OutboxStatus: {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  PUBLISHED: 'PUBLISHED',
  FAILED: 'FAILED'
};

export type OutboxStatus = (typeof OutboxStatus)[keyof typeof OutboxStatus]

}

export type PlanTier = $Enums.PlanTier

export const PlanTier: typeof $Enums.PlanTier

export type SubscriptionStatus = $Enums.SubscriptionStatus

export const SubscriptionStatus: typeof $Enums.SubscriptionStatus

export type OutboxStatus = $Enums.OutboxStatus

export const OutboxStatus: typeof $Enums.OutboxStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Plans
 * const plans = await prisma.plan.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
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
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Plans
   * const plans = await prisma.plan.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.plan`: Exposes CRUD operations for the **Plan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Plans
    * const plans = await prisma.plan.findMany()
    * ```
    */
  get plan(): Prisma.PlanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.paddleWebhookEvent`: Exposes CRUD operations for the **PaddleWebhookEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PaddleWebhookEvents
    * const paddleWebhookEvents = await prisma.paddleWebhookEvent.findMany()
    * ```
    */
  get paddleWebhookEvent(): Prisma.PaddleWebhookEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.subscription`: Exposes CRUD operations for the **Subscription** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Subscriptions
    * const subscriptions = await prisma.subscription.findMany()
    * ```
    */
  get subscription(): Prisma.SubscriptionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.usageCounter`: Exposes CRUD operations for the **UsageCounter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UsageCounters
    * const usageCounters = await prisma.usageCounter.findMany()
    * ```
    */
  get usageCounter(): Prisma.UsageCounterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.usageTopup`: Exposes CRUD operations for the **UsageTopup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UsageTopups
    * const usageTopups = await prisma.usageTopup.findMany()
    * ```
    */
  get usageTopup(): Prisma.UsageTopupDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kafkaEvent`: Exposes CRUD operations for the **KafkaEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KafkaEvents
    * const kafkaEvents = await prisma.kafkaEvent.findMany()
    * ```
    */
  get kafkaEvent(): Prisma.KafkaEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jobLock`: Exposes CRUD operations for the **JobLock** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more JobLocks
    * const jobLocks = await prisma.jobLock.findMany()
    * ```
    */
  get jobLock(): Prisma.JobLockDelegate<ExtArgs, ClientOptions>;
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
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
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
    Plan: 'Plan',
    PaddleWebhookEvent: 'PaddleWebhookEvent',
    Subscription: 'Subscription',
    UsageCounter: 'UsageCounter',
    UsageTopup: 'UsageTopup',
    KafkaEvent: 'KafkaEvent',
    JobLock: 'JobLock'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "plan" | "paddleWebhookEvent" | "subscription" | "usageCounter" | "usageTopup" | "kafkaEvent" | "jobLock"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Plan: {
        payload: Prisma.$PlanPayload<ExtArgs>
        fields: Prisma.PlanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          findFirst: {
            args: Prisma.PlanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          findMany: {
            args: Prisma.PlanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          create: {
            args: Prisma.PlanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          createMany: {
            args: Prisma.PlanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          delete: {
            args: Prisma.PlanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          update: {
            args: Prisma.PlanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          deleteMany: {
            args: Prisma.PlanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          upsert: {
            args: Prisma.PlanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          aggregate: {
            args: Prisma.PlanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlan>
          }
          groupBy: {
            args: Prisma.PlanGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlanGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlanCountArgs<ExtArgs>
            result: $Utils.Optional<PlanCountAggregateOutputType> | number
          }
        }
      }
      PaddleWebhookEvent: {
        payload: Prisma.$PaddleWebhookEventPayload<ExtArgs>
        fields: Prisma.PaddleWebhookEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaddleWebhookEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaddleWebhookEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>
          }
          findFirst: {
            args: Prisma.PaddleWebhookEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaddleWebhookEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>
          }
          findMany: {
            args: Prisma.PaddleWebhookEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>[]
          }
          create: {
            args: Prisma.PaddleWebhookEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>
          }
          createMany: {
            args: Prisma.PaddleWebhookEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaddleWebhookEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>[]
          }
          delete: {
            args: Prisma.PaddleWebhookEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>
          }
          update: {
            args: Prisma.PaddleWebhookEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>
          }
          deleteMany: {
            args: Prisma.PaddleWebhookEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaddleWebhookEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaddleWebhookEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>[]
          }
          upsert: {
            args: Prisma.PaddleWebhookEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaddleWebhookEventPayload>
          }
          aggregate: {
            args: Prisma.PaddleWebhookEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePaddleWebhookEvent>
          }
          groupBy: {
            args: Prisma.PaddleWebhookEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaddleWebhookEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaddleWebhookEventCountArgs<ExtArgs>
            result: $Utils.Optional<PaddleWebhookEventCountAggregateOutputType> | number
          }
        }
      }
      Subscription: {
        payload: Prisma.$SubscriptionPayload<ExtArgs>
        fields: Prisma.SubscriptionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SubscriptionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SubscriptionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          findFirst: {
            args: Prisma.SubscriptionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SubscriptionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          findMany: {
            args: Prisma.SubscriptionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>[]
          }
          create: {
            args: Prisma.SubscriptionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          createMany: {
            args: Prisma.SubscriptionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SubscriptionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>[]
          }
          delete: {
            args: Prisma.SubscriptionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          update: {
            args: Prisma.SubscriptionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          deleteMany: {
            args: Prisma.SubscriptionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SubscriptionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SubscriptionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>[]
          }
          upsert: {
            args: Prisma.SubscriptionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          aggregate: {
            args: Prisma.SubscriptionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSubscription>
          }
          groupBy: {
            args: Prisma.SubscriptionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SubscriptionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SubscriptionCountArgs<ExtArgs>
            result: $Utils.Optional<SubscriptionCountAggregateOutputType> | number
          }
        }
      }
      UsageCounter: {
        payload: Prisma.$UsageCounterPayload<ExtArgs>
        fields: Prisma.UsageCounterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsageCounterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsageCounterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>
          }
          findFirst: {
            args: Prisma.UsageCounterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsageCounterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>
          }
          findMany: {
            args: Prisma.UsageCounterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>[]
          }
          create: {
            args: Prisma.UsageCounterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>
          }
          createMany: {
            args: Prisma.UsageCounterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsageCounterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>[]
          }
          delete: {
            args: Prisma.UsageCounterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>
          }
          update: {
            args: Prisma.UsageCounterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>
          }
          deleteMany: {
            args: Prisma.UsageCounterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsageCounterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsageCounterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>[]
          }
          upsert: {
            args: Prisma.UsageCounterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageCounterPayload>
          }
          aggregate: {
            args: Prisma.UsageCounterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsageCounter>
          }
          groupBy: {
            args: Prisma.UsageCounterGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsageCounterGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsageCounterCountArgs<ExtArgs>
            result: $Utils.Optional<UsageCounterCountAggregateOutputType> | number
          }
        }
      }
      UsageTopup: {
        payload: Prisma.$UsageTopupPayload<ExtArgs>
        fields: Prisma.UsageTopupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsageTopupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsageTopupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>
          }
          findFirst: {
            args: Prisma.UsageTopupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsageTopupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>
          }
          findMany: {
            args: Prisma.UsageTopupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>[]
          }
          create: {
            args: Prisma.UsageTopupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>
          }
          createMany: {
            args: Prisma.UsageTopupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsageTopupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>[]
          }
          delete: {
            args: Prisma.UsageTopupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>
          }
          update: {
            args: Prisma.UsageTopupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>
          }
          deleteMany: {
            args: Prisma.UsageTopupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsageTopupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UsageTopupUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>[]
          }
          upsert: {
            args: Prisma.UsageTopupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsageTopupPayload>
          }
          aggregate: {
            args: Prisma.UsageTopupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsageTopup>
          }
          groupBy: {
            args: Prisma.UsageTopupGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsageTopupGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsageTopupCountArgs<ExtArgs>
            result: $Utils.Optional<UsageTopupCountAggregateOutputType> | number
          }
        }
      }
      KafkaEvent: {
        payload: Prisma.$KafkaEventPayload<ExtArgs>
        fields: Prisma.KafkaEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KafkaEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KafkaEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>
          }
          findFirst: {
            args: Prisma.KafkaEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KafkaEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>
          }
          findMany: {
            args: Prisma.KafkaEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>[]
          }
          create: {
            args: Prisma.KafkaEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>
          }
          createMany: {
            args: Prisma.KafkaEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KafkaEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>[]
          }
          delete: {
            args: Prisma.KafkaEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>
          }
          update: {
            args: Prisma.KafkaEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>
          }
          deleteMany: {
            args: Prisma.KafkaEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KafkaEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KafkaEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>[]
          }
          upsert: {
            args: Prisma.KafkaEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KafkaEventPayload>
          }
          aggregate: {
            args: Prisma.KafkaEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKafkaEvent>
          }
          groupBy: {
            args: Prisma.KafkaEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<KafkaEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.KafkaEventCountArgs<ExtArgs>
            result: $Utils.Optional<KafkaEventCountAggregateOutputType> | number
          }
        }
      }
      JobLock: {
        payload: Prisma.$JobLockPayload<ExtArgs>
        fields: Prisma.JobLockFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JobLockFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JobLockFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>
          }
          findFirst: {
            args: Prisma.JobLockFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JobLockFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>
          }
          findMany: {
            args: Prisma.JobLockFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>[]
          }
          create: {
            args: Prisma.JobLockCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>
          }
          createMany: {
            args: Prisma.JobLockCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JobLockCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>[]
          }
          delete: {
            args: Prisma.JobLockDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>
          }
          update: {
            args: Prisma.JobLockUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>
          }
          deleteMany: {
            args: Prisma.JobLockDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JobLockUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JobLockUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>[]
          }
          upsert: {
            args: Prisma.JobLockUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JobLockPayload>
          }
          aggregate: {
            args: Prisma.JobLockAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJobLock>
          }
          groupBy: {
            args: Prisma.JobLockGroupByArgs<ExtArgs>
            result: $Utils.Optional<JobLockGroupByOutputType>[]
          }
          count: {
            args: Prisma.JobLockCountArgs<ExtArgs>
            result: $Utils.Optional<JobLockCountAggregateOutputType> | number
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
     * Read more in our [docs](https://pris.ly/d/logging).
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
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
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
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    plan?: PlanOmit
    paddleWebhookEvent?: PaddleWebhookEventOmit
    subscription?: SubscriptionOmit
    usageCounter?: UsageCounterOmit
    usageTopup?: UsageTopupOmit
    kafkaEvent?: KafkaEventOmit
    jobLock?: JobLockOmit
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
   * Count Type PlanCountOutputType
   */

  export type PlanCountOutputType = {
    subscriptions: number
  }

  export type PlanCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | PlanCountOutputTypeCountSubscriptionsArgs
  }

  // Custom InputTypes
  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanCountOutputType
     */
    select?: PlanCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubscriptionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Plan
   */

  export type AggregatePlan = {
    _count: PlanCountAggregateOutputType | null
    _avg: PlanAvgAggregateOutputType | null
    _sum: PlanSumAggregateOutputType | null
    _min: PlanMinAggregateOutputType | null
    _max: PlanMaxAggregateOutputType | null
  }

  export type PlanAvgAggregateOutputType = {
    priceCents: number | null
    messageLimit: number | null
    durationDays: number | null
  }

  export type PlanSumAggregateOutputType = {
    priceCents: number | null
    messageLimit: number | null
    durationDays: number | null
  }

  export type PlanMinAggregateOutputType = {
    id: string | null
    tier: $Enums.PlanTier | null
    name: string | null
    priceCents: number | null
    messageLimit: number | null
    durationDays: number | null
    paddlePriceId: string | null
    createdAt: Date | null
  }

  export type PlanMaxAggregateOutputType = {
    id: string | null
    tier: $Enums.PlanTier | null
    name: string | null
    priceCents: number | null
    messageLimit: number | null
    durationDays: number | null
    paddlePriceId: string | null
    createdAt: Date | null
  }

  export type PlanCountAggregateOutputType = {
    id: number
    tier: number
    name: number
    priceCents: number
    messageLimit: number
    durationDays: number
    paddlePriceId: number
    createdAt: number
    _all: number
  }


  export type PlanAvgAggregateInputType = {
    priceCents?: true
    messageLimit?: true
    durationDays?: true
  }

  export type PlanSumAggregateInputType = {
    priceCents?: true
    messageLimit?: true
    durationDays?: true
  }

  export type PlanMinAggregateInputType = {
    id?: true
    tier?: true
    name?: true
    priceCents?: true
    messageLimit?: true
    durationDays?: true
    paddlePriceId?: true
    createdAt?: true
  }

  export type PlanMaxAggregateInputType = {
    id?: true
    tier?: true
    name?: true
    priceCents?: true
    messageLimit?: true
    durationDays?: true
    paddlePriceId?: true
    createdAt?: true
  }

  export type PlanCountAggregateInputType = {
    id?: true
    tier?: true
    name?: true
    priceCents?: true
    messageLimit?: true
    durationDays?: true
    paddlePriceId?: true
    createdAt?: true
    _all?: true
  }

  export type PlanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plan to aggregate.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Plans
    **/
    _count?: true | PlanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlanMaxAggregateInputType
  }

  export type GetPlanAggregateType<T extends PlanAggregateArgs> = {
        [P in keyof T & keyof AggregatePlan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlan[P]>
      : GetScalarType<T[P], AggregatePlan[P]>
  }




  export type PlanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanWhereInput
    orderBy?: PlanOrderByWithAggregationInput | PlanOrderByWithAggregationInput[]
    by: PlanScalarFieldEnum[] | PlanScalarFieldEnum
    having?: PlanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlanCountAggregateInputType | true
    _avg?: PlanAvgAggregateInputType
    _sum?: PlanSumAggregateInputType
    _min?: PlanMinAggregateInputType
    _max?: PlanMaxAggregateInputType
  }

  export type PlanGroupByOutputType = {
    id: string
    tier: $Enums.PlanTier
    name: string
    priceCents: number
    messageLimit: number | null
    durationDays: number
    paddlePriceId: string | null
    createdAt: Date
    _count: PlanCountAggregateOutputType | null
    _avg: PlanAvgAggregateOutputType | null
    _sum: PlanSumAggregateOutputType | null
    _min: PlanMinAggregateOutputType | null
    _max: PlanMaxAggregateOutputType | null
  }

  type GetPlanGroupByPayload<T extends PlanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlanGroupByOutputType[P]>
            : GetScalarType<T[P], PlanGroupByOutputType[P]>
        }
      >
    >


  export type PlanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tier?: boolean
    name?: boolean
    priceCents?: boolean
    messageLimit?: boolean
    durationDays?: boolean
    paddlePriceId?: boolean
    createdAt?: boolean
    subscriptions?: boolean | Plan$subscriptionsArgs<ExtArgs>
    _count?: boolean | PlanCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tier?: boolean
    name?: boolean
    priceCents?: boolean
    messageLimit?: boolean
    durationDays?: boolean
    paddlePriceId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tier?: boolean
    name?: boolean
    priceCents?: boolean
    messageLimit?: boolean
    durationDays?: boolean
    paddlePriceId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectScalar = {
    id?: boolean
    tier?: boolean
    name?: boolean
    priceCents?: boolean
    messageLimit?: boolean
    durationDays?: boolean
    paddlePriceId?: boolean
    createdAt?: boolean
  }

  export type PlanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tier" | "name" | "priceCents" | "messageLimit" | "durationDays" | "paddlePriceId" | "createdAt", ExtArgs["result"]["plan"]>
  export type PlanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | Plan$subscriptionsArgs<ExtArgs>
    _count?: boolean | PlanCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PlanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PlanIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PlanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Plan"
    objects: {
      subscriptions: Prisma.$SubscriptionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tier: $Enums.PlanTier
      name: string
      priceCents: number
      messageLimit: number | null
      durationDays: number
      paddlePriceId: string | null
      createdAt: Date
    }, ExtArgs["result"]["plan"]>
    composites: {}
  }

  type PlanGetPayload<S extends boolean | null | undefined | PlanDefaultArgs> = $Result.GetResult<Prisma.$PlanPayload, S>

  type PlanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlanCountAggregateInputType | true
    }

  export interface PlanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Plan'], meta: { name: 'Plan' } }
    /**
     * Find zero or one Plan that matches the filter.
     * @param {PlanFindUniqueArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanFindUniqueArgs>(args: SelectSubset<T, PlanFindUniqueArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Plan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanFindUniqueOrThrowArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanFindUniqueOrThrowArgs>(args: SelectSubset<T, PlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindFirstArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanFindFirstArgs>(args?: SelectSubset<T, PlanFindFirstArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindFirstOrThrowArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanFindFirstOrThrowArgs>(args?: SelectSubset<T, PlanFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Plans
     * const plans = await prisma.plan.findMany()
     * 
     * // Get first 10 Plans
     * const plans = await prisma.plan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const planWithIdOnly = await prisma.plan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlanFindManyArgs>(args?: SelectSubset<T, PlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Plan.
     * @param {PlanCreateArgs} args - Arguments to create a Plan.
     * @example
     * // Create one Plan
     * const Plan = await prisma.plan.create({
     *   data: {
     *     // ... data to create a Plan
     *   }
     * })
     * 
     */
    create<T extends PlanCreateArgs>(args: SelectSubset<T, PlanCreateArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Plans.
     * @param {PlanCreateManyArgs} args - Arguments to create many Plans.
     * @example
     * // Create many Plans
     * const plan = await prisma.plan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlanCreateManyArgs>(args?: SelectSubset<T, PlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Plans and returns the data saved in the database.
     * @param {PlanCreateManyAndReturnArgs} args - Arguments to create many Plans.
     * @example
     * // Create many Plans
     * const plan = await prisma.plan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Plans and only return the `id`
     * const planWithIdOnly = await prisma.plan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlanCreateManyAndReturnArgs>(args?: SelectSubset<T, PlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Plan.
     * @param {PlanDeleteArgs} args - Arguments to delete one Plan.
     * @example
     * // Delete one Plan
     * const Plan = await prisma.plan.delete({
     *   where: {
     *     // ... filter to delete one Plan
     *   }
     * })
     * 
     */
    delete<T extends PlanDeleteArgs>(args: SelectSubset<T, PlanDeleteArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Plan.
     * @param {PlanUpdateArgs} args - Arguments to update one Plan.
     * @example
     * // Update one Plan
     * const plan = await prisma.plan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlanUpdateArgs>(args: SelectSubset<T, PlanUpdateArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Plans.
     * @param {PlanDeleteManyArgs} args - Arguments to filter Plans to delete.
     * @example
     * // Delete a few Plans
     * const { count } = await prisma.plan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlanDeleteManyArgs>(args?: SelectSubset<T, PlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Plans
     * const plan = await prisma.plan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlanUpdateManyArgs>(args: SelectSubset<T, PlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plans and returns the data updated in the database.
     * @param {PlanUpdateManyAndReturnArgs} args - Arguments to update many Plans.
     * @example
     * // Update many Plans
     * const plan = await prisma.plan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Plans and only return the `id`
     * const planWithIdOnly = await prisma.plan.updateManyAndReturn({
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
    updateManyAndReturn<T extends PlanUpdateManyAndReturnArgs>(args: SelectSubset<T, PlanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Plan.
     * @param {PlanUpsertArgs} args - Arguments to update or create a Plan.
     * @example
     * // Update or create a Plan
     * const plan = await prisma.plan.upsert({
     *   create: {
     *     // ... data to create a Plan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Plan we want to update
     *   }
     * })
     */
    upsert<T extends PlanUpsertArgs>(args: SelectSubset<T, PlanUpsertArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanCountArgs} args - Arguments to filter Plans to count.
     * @example
     * // Count the number of Plans
     * const count = await prisma.plan.count({
     *   where: {
     *     // ... the filter for the Plans we want to count
     *   }
     * })
    **/
    count<T extends PlanCountArgs>(
      args?: Subset<T, PlanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Plan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PlanAggregateArgs>(args: Subset<T, PlanAggregateArgs>): Prisma.PrismaPromise<GetPlanAggregateType<T>>

    /**
     * Group by Plan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanGroupByArgs} args - Group by arguments.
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
      T extends PlanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlanGroupByArgs['orderBy'] }
        : { orderBy?: PlanGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Plan model
   */
  readonly fields: PlanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Plan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subscriptions<T extends Plan$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, Plan$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Plan model
   */
  interface PlanFieldRefs {
    readonly id: FieldRef<"Plan", 'String'>
    readonly tier: FieldRef<"Plan", 'PlanTier'>
    readonly name: FieldRef<"Plan", 'String'>
    readonly priceCents: FieldRef<"Plan", 'Int'>
    readonly messageLimit: FieldRef<"Plan", 'Int'>
    readonly durationDays: FieldRef<"Plan", 'Int'>
    readonly paddlePriceId: FieldRef<"Plan", 'String'>
    readonly createdAt: FieldRef<"Plan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Plan findUnique
   */
  export type PlanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan findUniqueOrThrow
   */
  export type PlanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan findFirst
   */
  export type PlanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan findFirstOrThrow
   */
  export type PlanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan findMany
   */
  export type PlanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plans to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan create
   */
  export type PlanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The data needed to create a Plan.
     */
    data: XOR<PlanCreateInput, PlanUncheckedCreateInput>
  }

  /**
   * Plan createMany
   */
  export type PlanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Plans.
     */
    data: PlanCreateManyInput | PlanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plan createManyAndReturn
   */
  export type PlanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * The data used to create many Plans.
     */
    data: PlanCreateManyInput | PlanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plan update
   */
  export type PlanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The data needed to update a Plan.
     */
    data: XOR<PlanUpdateInput, PlanUncheckedUpdateInput>
    /**
     * Choose, which Plan to update.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan updateMany
   */
  export type PlanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Plans.
     */
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyInput>
    /**
     * Filter which Plans to update
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to update.
     */
    limit?: number
  }

  /**
   * Plan updateManyAndReturn
   */
  export type PlanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * The data used to update Plans.
     */
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyInput>
    /**
     * Filter which Plans to update
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to update.
     */
    limit?: number
  }

  /**
   * Plan upsert
   */
  export type PlanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The filter to search for the Plan to update in case it exists.
     */
    where: PlanWhereUniqueInput
    /**
     * In case the Plan found by the `where` argument doesn't exist, create a new Plan with this data.
     */
    create: XOR<PlanCreateInput, PlanUncheckedCreateInput>
    /**
     * In case the Plan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlanUpdateInput, PlanUncheckedUpdateInput>
  }

  /**
   * Plan delete
   */
  export type PlanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter which Plan to delete.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan deleteMany
   */
  export type PlanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plans to delete
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to delete.
     */
    limit?: number
  }

  /**
   * Plan.subscriptions
   */
  export type Plan$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    where?: SubscriptionWhereInput
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    cursor?: SubscriptionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Plan without action
   */
  export type PlanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
  }


  /**
   * Model PaddleWebhookEvent
   */

  export type AggregatePaddleWebhookEvent = {
    _count: PaddleWebhookEventCountAggregateOutputType | null
    _min: PaddleWebhookEventMinAggregateOutputType | null
    _max: PaddleWebhookEventMaxAggregateOutputType | null
  }

  export type PaddleWebhookEventMinAggregateOutputType = {
    id: string | null
    eventType: string | null
    processedAt: Date | null
  }

  export type PaddleWebhookEventMaxAggregateOutputType = {
    id: string | null
    eventType: string | null
    processedAt: Date | null
  }

  export type PaddleWebhookEventCountAggregateOutputType = {
    id: number
    eventType: number
    processedAt: number
    _all: number
  }


  export type PaddleWebhookEventMinAggregateInputType = {
    id?: true
    eventType?: true
    processedAt?: true
  }

  export type PaddleWebhookEventMaxAggregateInputType = {
    id?: true
    eventType?: true
    processedAt?: true
  }

  export type PaddleWebhookEventCountAggregateInputType = {
    id?: true
    eventType?: true
    processedAt?: true
    _all?: true
  }

  export type PaddleWebhookEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaddleWebhookEvent to aggregate.
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaddleWebhookEvents to fetch.
     */
    orderBy?: PaddleWebhookEventOrderByWithRelationInput | PaddleWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaddleWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaddleWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaddleWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PaddleWebhookEvents
    **/
    _count?: true | PaddleWebhookEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaddleWebhookEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaddleWebhookEventMaxAggregateInputType
  }

  export type GetPaddleWebhookEventAggregateType<T extends PaddleWebhookEventAggregateArgs> = {
        [P in keyof T & keyof AggregatePaddleWebhookEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePaddleWebhookEvent[P]>
      : GetScalarType<T[P], AggregatePaddleWebhookEvent[P]>
  }




  export type PaddleWebhookEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaddleWebhookEventWhereInput
    orderBy?: PaddleWebhookEventOrderByWithAggregationInput | PaddleWebhookEventOrderByWithAggregationInput[]
    by: PaddleWebhookEventScalarFieldEnum[] | PaddleWebhookEventScalarFieldEnum
    having?: PaddleWebhookEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaddleWebhookEventCountAggregateInputType | true
    _min?: PaddleWebhookEventMinAggregateInputType
    _max?: PaddleWebhookEventMaxAggregateInputType
  }

  export type PaddleWebhookEventGroupByOutputType = {
    id: string
    eventType: string
    processedAt: Date
    _count: PaddleWebhookEventCountAggregateOutputType | null
    _min: PaddleWebhookEventMinAggregateOutputType | null
    _max: PaddleWebhookEventMaxAggregateOutputType | null
  }

  type GetPaddleWebhookEventGroupByPayload<T extends PaddleWebhookEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaddleWebhookEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaddleWebhookEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaddleWebhookEventGroupByOutputType[P]>
            : GetScalarType<T[P], PaddleWebhookEventGroupByOutputType[P]>
        }
      >
    >


  export type PaddleWebhookEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["paddleWebhookEvent"]>

  export type PaddleWebhookEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["paddleWebhookEvent"]>

  export type PaddleWebhookEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    processedAt?: boolean
  }, ExtArgs["result"]["paddleWebhookEvent"]>

  export type PaddleWebhookEventSelectScalar = {
    id?: boolean
    eventType?: boolean
    processedAt?: boolean
  }

  export type PaddleWebhookEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventType" | "processedAt", ExtArgs["result"]["paddleWebhookEvent"]>

  export type $PaddleWebhookEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PaddleWebhookEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventType: string
      processedAt: Date
    }, ExtArgs["result"]["paddleWebhookEvent"]>
    composites: {}
  }

  type PaddleWebhookEventGetPayload<S extends boolean | null | undefined | PaddleWebhookEventDefaultArgs> = $Result.GetResult<Prisma.$PaddleWebhookEventPayload, S>

  type PaddleWebhookEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaddleWebhookEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaddleWebhookEventCountAggregateInputType | true
    }

  export interface PaddleWebhookEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PaddleWebhookEvent'], meta: { name: 'PaddleWebhookEvent' } }
    /**
     * Find zero or one PaddleWebhookEvent that matches the filter.
     * @param {PaddleWebhookEventFindUniqueArgs} args - Arguments to find a PaddleWebhookEvent
     * @example
     * // Get one PaddleWebhookEvent
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaddleWebhookEventFindUniqueArgs>(args: SelectSubset<T, PaddleWebhookEventFindUniqueArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PaddleWebhookEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaddleWebhookEventFindUniqueOrThrowArgs} args - Arguments to find a PaddleWebhookEvent
     * @example
     * // Get one PaddleWebhookEvent
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaddleWebhookEventFindUniqueOrThrowArgs>(args: SelectSubset<T, PaddleWebhookEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaddleWebhookEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventFindFirstArgs} args - Arguments to find a PaddleWebhookEvent
     * @example
     * // Get one PaddleWebhookEvent
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaddleWebhookEventFindFirstArgs>(args?: SelectSubset<T, PaddleWebhookEventFindFirstArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PaddleWebhookEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventFindFirstOrThrowArgs} args - Arguments to find a PaddleWebhookEvent
     * @example
     * // Get one PaddleWebhookEvent
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaddleWebhookEventFindFirstOrThrowArgs>(args?: SelectSubset<T, PaddleWebhookEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PaddleWebhookEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PaddleWebhookEvents
     * const paddleWebhookEvents = await prisma.paddleWebhookEvent.findMany()
     * 
     * // Get first 10 PaddleWebhookEvents
     * const paddleWebhookEvents = await prisma.paddleWebhookEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paddleWebhookEventWithIdOnly = await prisma.paddleWebhookEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaddleWebhookEventFindManyArgs>(args?: SelectSubset<T, PaddleWebhookEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PaddleWebhookEvent.
     * @param {PaddleWebhookEventCreateArgs} args - Arguments to create a PaddleWebhookEvent.
     * @example
     * // Create one PaddleWebhookEvent
     * const PaddleWebhookEvent = await prisma.paddleWebhookEvent.create({
     *   data: {
     *     // ... data to create a PaddleWebhookEvent
     *   }
     * })
     * 
     */
    create<T extends PaddleWebhookEventCreateArgs>(args: SelectSubset<T, PaddleWebhookEventCreateArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PaddleWebhookEvents.
     * @param {PaddleWebhookEventCreateManyArgs} args - Arguments to create many PaddleWebhookEvents.
     * @example
     * // Create many PaddleWebhookEvents
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaddleWebhookEventCreateManyArgs>(args?: SelectSubset<T, PaddleWebhookEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PaddleWebhookEvents and returns the data saved in the database.
     * @param {PaddleWebhookEventCreateManyAndReturnArgs} args - Arguments to create many PaddleWebhookEvents.
     * @example
     * // Create many PaddleWebhookEvents
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PaddleWebhookEvents and only return the `id`
     * const paddleWebhookEventWithIdOnly = await prisma.paddleWebhookEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaddleWebhookEventCreateManyAndReturnArgs>(args?: SelectSubset<T, PaddleWebhookEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PaddleWebhookEvent.
     * @param {PaddleWebhookEventDeleteArgs} args - Arguments to delete one PaddleWebhookEvent.
     * @example
     * // Delete one PaddleWebhookEvent
     * const PaddleWebhookEvent = await prisma.paddleWebhookEvent.delete({
     *   where: {
     *     // ... filter to delete one PaddleWebhookEvent
     *   }
     * })
     * 
     */
    delete<T extends PaddleWebhookEventDeleteArgs>(args: SelectSubset<T, PaddleWebhookEventDeleteArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PaddleWebhookEvent.
     * @param {PaddleWebhookEventUpdateArgs} args - Arguments to update one PaddleWebhookEvent.
     * @example
     * // Update one PaddleWebhookEvent
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaddleWebhookEventUpdateArgs>(args: SelectSubset<T, PaddleWebhookEventUpdateArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PaddleWebhookEvents.
     * @param {PaddleWebhookEventDeleteManyArgs} args - Arguments to filter PaddleWebhookEvents to delete.
     * @example
     * // Delete a few PaddleWebhookEvents
     * const { count } = await prisma.paddleWebhookEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaddleWebhookEventDeleteManyArgs>(args?: SelectSubset<T, PaddleWebhookEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaddleWebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PaddleWebhookEvents
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaddleWebhookEventUpdateManyArgs>(args: SelectSubset<T, PaddleWebhookEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PaddleWebhookEvents and returns the data updated in the database.
     * @param {PaddleWebhookEventUpdateManyAndReturnArgs} args - Arguments to update many PaddleWebhookEvents.
     * @example
     * // Update many PaddleWebhookEvents
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PaddleWebhookEvents and only return the `id`
     * const paddleWebhookEventWithIdOnly = await prisma.paddleWebhookEvent.updateManyAndReturn({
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
    updateManyAndReturn<T extends PaddleWebhookEventUpdateManyAndReturnArgs>(args: SelectSubset<T, PaddleWebhookEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PaddleWebhookEvent.
     * @param {PaddleWebhookEventUpsertArgs} args - Arguments to update or create a PaddleWebhookEvent.
     * @example
     * // Update or create a PaddleWebhookEvent
     * const paddleWebhookEvent = await prisma.paddleWebhookEvent.upsert({
     *   create: {
     *     // ... data to create a PaddleWebhookEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PaddleWebhookEvent we want to update
     *   }
     * })
     */
    upsert<T extends PaddleWebhookEventUpsertArgs>(args: SelectSubset<T, PaddleWebhookEventUpsertArgs<ExtArgs>>): Prisma__PaddleWebhookEventClient<$Result.GetResult<Prisma.$PaddleWebhookEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PaddleWebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventCountArgs} args - Arguments to filter PaddleWebhookEvents to count.
     * @example
     * // Count the number of PaddleWebhookEvents
     * const count = await prisma.paddleWebhookEvent.count({
     *   where: {
     *     // ... the filter for the PaddleWebhookEvents we want to count
     *   }
     * })
    **/
    count<T extends PaddleWebhookEventCountArgs>(
      args?: Subset<T, PaddleWebhookEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaddleWebhookEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PaddleWebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PaddleWebhookEventAggregateArgs>(args: Subset<T, PaddleWebhookEventAggregateArgs>): Prisma.PrismaPromise<GetPaddleWebhookEventAggregateType<T>>

    /**
     * Group by PaddleWebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaddleWebhookEventGroupByArgs} args - Group by arguments.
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
      T extends PaddleWebhookEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaddleWebhookEventGroupByArgs['orderBy'] }
        : { orderBy?: PaddleWebhookEventGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PaddleWebhookEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaddleWebhookEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PaddleWebhookEvent model
   */
  readonly fields: PaddleWebhookEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PaddleWebhookEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaddleWebhookEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the PaddleWebhookEvent model
   */
  interface PaddleWebhookEventFieldRefs {
    readonly id: FieldRef<"PaddleWebhookEvent", 'String'>
    readonly eventType: FieldRef<"PaddleWebhookEvent", 'String'>
    readonly processedAt: FieldRef<"PaddleWebhookEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PaddleWebhookEvent findUnique
   */
  export type PaddleWebhookEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which PaddleWebhookEvent to fetch.
     */
    where: PaddleWebhookEventWhereUniqueInput
  }

  /**
   * PaddleWebhookEvent findUniqueOrThrow
   */
  export type PaddleWebhookEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which PaddleWebhookEvent to fetch.
     */
    where: PaddleWebhookEventWhereUniqueInput
  }

  /**
   * PaddleWebhookEvent findFirst
   */
  export type PaddleWebhookEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which PaddleWebhookEvent to fetch.
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaddleWebhookEvents to fetch.
     */
    orderBy?: PaddleWebhookEventOrderByWithRelationInput | PaddleWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaddleWebhookEvents.
     */
    cursor?: PaddleWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaddleWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaddleWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaddleWebhookEvents.
     */
    distinct?: PaddleWebhookEventScalarFieldEnum | PaddleWebhookEventScalarFieldEnum[]
  }

  /**
   * PaddleWebhookEvent findFirstOrThrow
   */
  export type PaddleWebhookEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which PaddleWebhookEvent to fetch.
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaddleWebhookEvents to fetch.
     */
    orderBy?: PaddleWebhookEventOrderByWithRelationInput | PaddleWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PaddleWebhookEvents.
     */
    cursor?: PaddleWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaddleWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaddleWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaddleWebhookEvents.
     */
    distinct?: PaddleWebhookEventScalarFieldEnum | PaddleWebhookEventScalarFieldEnum[]
  }

  /**
   * PaddleWebhookEvent findMany
   */
  export type PaddleWebhookEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which PaddleWebhookEvents to fetch.
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PaddleWebhookEvents to fetch.
     */
    orderBy?: PaddleWebhookEventOrderByWithRelationInput | PaddleWebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PaddleWebhookEvents.
     */
    cursor?: PaddleWebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PaddleWebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PaddleWebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PaddleWebhookEvents.
     */
    distinct?: PaddleWebhookEventScalarFieldEnum | PaddleWebhookEventScalarFieldEnum[]
  }

  /**
   * PaddleWebhookEvent create
   */
  export type PaddleWebhookEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * The data needed to create a PaddleWebhookEvent.
     */
    data: XOR<PaddleWebhookEventCreateInput, PaddleWebhookEventUncheckedCreateInput>
  }

  /**
   * PaddleWebhookEvent createMany
   */
  export type PaddleWebhookEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PaddleWebhookEvents.
     */
    data: PaddleWebhookEventCreateManyInput | PaddleWebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaddleWebhookEvent createManyAndReturn
   */
  export type PaddleWebhookEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * The data used to create many PaddleWebhookEvents.
     */
    data: PaddleWebhookEventCreateManyInput | PaddleWebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PaddleWebhookEvent update
   */
  export type PaddleWebhookEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * The data needed to update a PaddleWebhookEvent.
     */
    data: XOR<PaddleWebhookEventUpdateInput, PaddleWebhookEventUncheckedUpdateInput>
    /**
     * Choose, which PaddleWebhookEvent to update.
     */
    where: PaddleWebhookEventWhereUniqueInput
  }

  /**
   * PaddleWebhookEvent updateMany
   */
  export type PaddleWebhookEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PaddleWebhookEvents.
     */
    data: XOR<PaddleWebhookEventUpdateManyMutationInput, PaddleWebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which PaddleWebhookEvents to update
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * Limit how many PaddleWebhookEvents to update.
     */
    limit?: number
  }

  /**
   * PaddleWebhookEvent updateManyAndReturn
   */
  export type PaddleWebhookEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * The data used to update PaddleWebhookEvents.
     */
    data: XOR<PaddleWebhookEventUpdateManyMutationInput, PaddleWebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which PaddleWebhookEvents to update
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * Limit how many PaddleWebhookEvents to update.
     */
    limit?: number
  }

  /**
   * PaddleWebhookEvent upsert
   */
  export type PaddleWebhookEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * The filter to search for the PaddleWebhookEvent to update in case it exists.
     */
    where: PaddleWebhookEventWhereUniqueInput
    /**
     * In case the PaddleWebhookEvent found by the `where` argument doesn't exist, create a new PaddleWebhookEvent with this data.
     */
    create: XOR<PaddleWebhookEventCreateInput, PaddleWebhookEventUncheckedCreateInput>
    /**
     * In case the PaddleWebhookEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaddleWebhookEventUpdateInput, PaddleWebhookEventUncheckedUpdateInput>
  }

  /**
   * PaddleWebhookEvent delete
   */
  export type PaddleWebhookEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
    /**
     * Filter which PaddleWebhookEvent to delete.
     */
    where: PaddleWebhookEventWhereUniqueInput
  }

  /**
   * PaddleWebhookEvent deleteMany
   */
  export type PaddleWebhookEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PaddleWebhookEvents to delete
     */
    where?: PaddleWebhookEventWhereInput
    /**
     * Limit how many PaddleWebhookEvents to delete.
     */
    limit?: number
  }

  /**
   * PaddleWebhookEvent without action
   */
  export type PaddleWebhookEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaddleWebhookEvent
     */
    select?: PaddleWebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PaddleWebhookEvent
     */
    omit?: PaddleWebhookEventOmit<ExtArgs> | null
  }


  /**
   * Model Subscription
   */

  export type AggregateSubscription = {
    _count: SubscriptionCountAggregateOutputType | null
    _min: SubscriptionMinAggregateOutputType | null
    _max: SubscriptionMaxAggregateOutputType | null
  }

  export type SubscriptionMinAggregateOutputType = {
    id: string | null
    businessId: string | null
    planId: string | null
    status: $Enums.SubscriptionStatus | null
    autoRenew: boolean | null
    currentPeriodStart: Date | null
    currentPeriodEnd: Date | null
    paymentProvider: string | null
    externalReference: string | null
    expiredNotifiedAt: Date | null
    expiryReminderSentFor: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubscriptionMaxAggregateOutputType = {
    id: string | null
    businessId: string | null
    planId: string | null
    status: $Enums.SubscriptionStatus | null
    autoRenew: boolean | null
    currentPeriodStart: Date | null
    currentPeriodEnd: Date | null
    paymentProvider: string | null
    externalReference: string | null
    expiredNotifiedAt: Date | null
    expiryReminderSentFor: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubscriptionCountAggregateOutputType = {
    id: number
    businessId: number
    planId: number
    status: number
    autoRenew: number
    currentPeriodStart: number
    currentPeriodEnd: number
    paymentProvider: number
    externalReference: number
    expiredNotifiedAt: number
    expiryReminderSentFor: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SubscriptionMinAggregateInputType = {
    id?: true
    businessId?: true
    planId?: true
    status?: true
    autoRenew?: true
    currentPeriodStart?: true
    currentPeriodEnd?: true
    paymentProvider?: true
    externalReference?: true
    expiredNotifiedAt?: true
    expiryReminderSentFor?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubscriptionMaxAggregateInputType = {
    id?: true
    businessId?: true
    planId?: true
    status?: true
    autoRenew?: true
    currentPeriodStart?: true
    currentPeriodEnd?: true
    paymentProvider?: true
    externalReference?: true
    expiredNotifiedAt?: true
    expiryReminderSentFor?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubscriptionCountAggregateInputType = {
    id?: true
    businessId?: true
    planId?: true
    status?: true
    autoRenew?: true
    currentPeriodStart?: true
    currentPeriodEnd?: true
    paymentProvider?: true
    externalReference?: true
    expiredNotifiedAt?: true
    expiryReminderSentFor?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SubscriptionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Subscription to aggregate.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Subscriptions
    **/
    _count?: true | SubscriptionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SubscriptionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SubscriptionMaxAggregateInputType
  }

  export type GetSubscriptionAggregateType<T extends SubscriptionAggregateArgs> = {
        [P in keyof T & keyof AggregateSubscription]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSubscription[P]>
      : GetScalarType<T[P], AggregateSubscription[P]>
  }




  export type SubscriptionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubscriptionWhereInput
    orderBy?: SubscriptionOrderByWithAggregationInput | SubscriptionOrderByWithAggregationInput[]
    by: SubscriptionScalarFieldEnum[] | SubscriptionScalarFieldEnum
    having?: SubscriptionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SubscriptionCountAggregateInputType | true
    _min?: SubscriptionMinAggregateInputType
    _max?: SubscriptionMaxAggregateInputType
  }

  export type SubscriptionGroupByOutputType = {
    id: string
    businessId: string
    planId: string
    status: $Enums.SubscriptionStatus
    autoRenew: boolean
    currentPeriodStart: Date
    currentPeriodEnd: Date
    paymentProvider: string | null
    externalReference: string | null
    expiredNotifiedAt: Date | null
    expiryReminderSentFor: Date | null
    createdAt: Date
    updatedAt: Date
    _count: SubscriptionCountAggregateOutputType | null
    _min: SubscriptionMinAggregateOutputType | null
    _max: SubscriptionMaxAggregateOutputType | null
  }

  type GetSubscriptionGroupByPayload<T extends SubscriptionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SubscriptionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SubscriptionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SubscriptionGroupByOutputType[P]>
            : GetScalarType<T[P], SubscriptionGroupByOutputType[P]>
        }
      >
    >


  export type SubscriptionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    planId?: boolean
    status?: boolean
    autoRenew?: boolean
    currentPeriodStart?: boolean
    currentPeriodEnd?: boolean
    paymentProvider?: boolean
    externalReference?: boolean
    expiredNotifiedAt?: boolean
    expiryReminderSentFor?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    planId?: boolean
    status?: boolean
    autoRenew?: boolean
    currentPeriodStart?: boolean
    currentPeriodEnd?: boolean
    paymentProvider?: boolean
    externalReference?: boolean
    expiredNotifiedAt?: boolean
    expiryReminderSentFor?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    planId?: boolean
    status?: boolean
    autoRenew?: boolean
    currentPeriodStart?: boolean
    currentPeriodEnd?: boolean
    paymentProvider?: boolean
    externalReference?: boolean
    expiredNotifiedAt?: boolean
    expiryReminderSentFor?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectScalar = {
    id?: boolean
    businessId?: boolean
    planId?: boolean
    status?: boolean
    autoRenew?: boolean
    currentPeriodStart?: boolean
    currentPeriodEnd?: boolean
    paymentProvider?: boolean
    externalReference?: boolean
    expiredNotifiedAt?: boolean
    expiryReminderSentFor?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SubscriptionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "businessId" | "planId" | "status" | "autoRenew" | "currentPeriodStart" | "currentPeriodEnd" | "paymentProvider" | "externalReference" | "expiredNotifiedAt" | "expiryReminderSentFor" | "createdAt" | "updatedAt", ExtArgs["result"]["subscription"]>
  export type SubscriptionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }
  export type SubscriptionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }
  export type SubscriptionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }

  export type $SubscriptionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Subscription"
    objects: {
      plan: Prisma.$PlanPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      businessId: string
      planId: string
      status: $Enums.SubscriptionStatus
      autoRenew: boolean
      currentPeriodStart: Date
      currentPeriodEnd: Date
      paymentProvider: string | null
      externalReference: string | null
      expiredNotifiedAt: Date | null
      expiryReminderSentFor: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["subscription"]>
    composites: {}
  }

  type SubscriptionGetPayload<S extends boolean | null | undefined | SubscriptionDefaultArgs> = $Result.GetResult<Prisma.$SubscriptionPayload, S>

  type SubscriptionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SubscriptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SubscriptionCountAggregateInputType | true
    }

  export interface SubscriptionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Subscription'], meta: { name: 'Subscription' } }
    /**
     * Find zero or one Subscription that matches the filter.
     * @param {SubscriptionFindUniqueArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubscriptionFindUniqueArgs>(args: SelectSubset<T, SubscriptionFindUniqueArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Subscription that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SubscriptionFindUniqueOrThrowArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubscriptionFindUniqueOrThrowArgs>(args: SelectSubset<T, SubscriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Subscription that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionFindFirstArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubscriptionFindFirstArgs>(args?: SelectSubset<T, SubscriptionFindFirstArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Subscription that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionFindFirstOrThrowArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubscriptionFindFirstOrThrowArgs>(args?: SelectSubset<T, SubscriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Subscriptions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Subscriptions
     * const subscriptions = await prisma.subscription.findMany()
     * 
     * // Get first 10 Subscriptions
     * const subscriptions = await prisma.subscription.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const subscriptionWithIdOnly = await prisma.subscription.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SubscriptionFindManyArgs>(args?: SelectSubset<T, SubscriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Subscription.
     * @param {SubscriptionCreateArgs} args - Arguments to create a Subscription.
     * @example
     * // Create one Subscription
     * const Subscription = await prisma.subscription.create({
     *   data: {
     *     // ... data to create a Subscription
     *   }
     * })
     * 
     */
    create<T extends SubscriptionCreateArgs>(args: SelectSubset<T, SubscriptionCreateArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Subscriptions.
     * @param {SubscriptionCreateManyArgs} args - Arguments to create many Subscriptions.
     * @example
     * // Create many Subscriptions
     * const subscription = await prisma.subscription.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SubscriptionCreateManyArgs>(args?: SelectSubset<T, SubscriptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Subscriptions and returns the data saved in the database.
     * @param {SubscriptionCreateManyAndReturnArgs} args - Arguments to create many Subscriptions.
     * @example
     * // Create many Subscriptions
     * const subscription = await prisma.subscription.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Subscriptions and only return the `id`
     * const subscriptionWithIdOnly = await prisma.subscription.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SubscriptionCreateManyAndReturnArgs>(args?: SelectSubset<T, SubscriptionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Subscription.
     * @param {SubscriptionDeleteArgs} args - Arguments to delete one Subscription.
     * @example
     * // Delete one Subscription
     * const Subscription = await prisma.subscription.delete({
     *   where: {
     *     // ... filter to delete one Subscription
     *   }
     * })
     * 
     */
    delete<T extends SubscriptionDeleteArgs>(args: SelectSubset<T, SubscriptionDeleteArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Subscription.
     * @param {SubscriptionUpdateArgs} args - Arguments to update one Subscription.
     * @example
     * // Update one Subscription
     * const subscription = await prisma.subscription.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SubscriptionUpdateArgs>(args: SelectSubset<T, SubscriptionUpdateArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Subscriptions.
     * @param {SubscriptionDeleteManyArgs} args - Arguments to filter Subscriptions to delete.
     * @example
     * // Delete a few Subscriptions
     * const { count } = await prisma.subscription.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SubscriptionDeleteManyArgs>(args?: SelectSubset<T, SubscriptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Subscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Subscriptions
     * const subscription = await prisma.subscription.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SubscriptionUpdateManyArgs>(args: SelectSubset<T, SubscriptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Subscriptions and returns the data updated in the database.
     * @param {SubscriptionUpdateManyAndReturnArgs} args - Arguments to update many Subscriptions.
     * @example
     * // Update many Subscriptions
     * const subscription = await prisma.subscription.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Subscriptions and only return the `id`
     * const subscriptionWithIdOnly = await prisma.subscription.updateManyAndReturn({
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
    updateManyAndReturn<T extends SubscriptionUpdateManyAndReturnArgs>(args: SelectSubset<T, SubscriptionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Subscription.
     * @param {SubscriptionUpsertArgs} args - Arguments to update or create a Subscription.
     * @example
     * // Update or create a Subscription
     * const subscription = await prisma.subscription.upsert({
     *   create: {
     *     // ... data to create a Subscription
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Subscription we want to update
     *   }
     * })
     */
    upsert<T extends SubscriptionUpsertArgs>(args: SelectSubset<T, SubscriptionUpsertArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Subscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionCountArgs} args - Arguments to filter Subscriptions to count.
     * @example
     * // Count the number of Subscriptions
     * const count = await prisma.subscription.count({
     *   where: {
     *     // ... the filter for the Subscriptions we want to count
     *   }
     * })
    **/
    count<T extends SubscriptionCountArgs>(
      args?: Subset<T, SubscriptionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SubscriptionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Subscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SubscriptionAggregateArgs>(args: Subset<T, SubscriptionAggregateArgs>): Prisma.PrismaPromise<GetSubscriptionAggregateType<T>>

    /**
     * Group by Subscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionGroupByArgs} args - Group by arguments.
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
      T extends SubscriptionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SubscriptionGroupByArgs['orderBy'] }
        : { orderBy?: SubscriptionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SubscriptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubscriptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Subscription model
   */
  readonly fields: SubscriptionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Subscription.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SubscriptionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plan<T extends PlanDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlanDefaultArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Subscription model
   */
  interface SubscriptionFieldRefs {
    readonly id: FieldRef<"Subscription", 'String'>
    readonly businessId: FieldRef<"Subscription", 'String'>
    readonly planId: FieldRef<"Subscription", 'String'>
    readonly status: FieldRef<"Subscription", 'SubscriptionStatus'>
    readonly autoRenew: FieldRef<"Subscription", 'Boolean'>
    readonly currentPeriodStart: FieldRef<"Subscription", 'DateTime'>
    readonly currentPeriodEnd: FieldRef<"Subscription", 'DateTime'>
    readonly paymentProvider: FieldRef<"Subscription", 'String'>
    readonly externalReference: FieldRef<"Subscription", 'String'>
    readonly expiredNotifiedAt: FieldRef<"Subscription", 'DateTime'>
    readonly expiryReminderSentFor: FieldRef<"Subscription", 'DateTime'>
    readonly createdAt: FieldRef<"Subscription", 'DateTime'>
    readonly updatedAt: FieldRef<"Subscription", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Subscription findUnique
   */
  export type SubscriptionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription findUniqueOrThrow
   */
  export type SubscriptionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription findFirst
   */
  export type SubscriptionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Subscriptions.
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Subscriptions.
     */
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Subscription findFirstOrThrow
   */
  export type SubscriptionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Subscriptions.
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Subscriptions.
     */
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Subscription findMany
   */
  export type SubscriptionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscriptions to fetch.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Subscriptions.
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Subscriptions.
     */
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Subscription create
   */
  export type SubscriptionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * The data needed to create a Subscription.
     */
    data: XOR<SubscriptionCreateInput, SubscriptionUncheckedCreateInput>
  }

  /**
   * Subscription createMany
   */
  export type SubscriptionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Subscriptions.
     */
    data: SubscriptionCreateManyInput | SubscriptionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Subscription createManyAndReturn
   */
  export type SubscriptionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * The data used to create many Subscriptions.
     */
    data: SubscriptionCreateManyInput | SubscriptionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Subscription update
   */
  export type SubscriptionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * The data needed to update a Subscription.
     */
    data: XOR<SubscriptionUpdateInput, SubscriptionUncheckedUpdateInput>
    /**
     * Choose, which Subscription to update.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription updateMany
   */
  export type SubscriptionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Subscriptions.
     */
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyInput>
    /**
     * Filter which Subscriptions to update
     */
    where?: SubscriptionWhereInput
    /**
     * Limit how many Subscriptions to update.
     */
    limit?: number
  }

  /**
   * Subscription updateManyAndReturn
   */
  export type SubscriptionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * The data used to update Subscriptions.
     */
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyInput>
    /**
     * Filter which Subscriptions to update
     */
    where?: SubscriptionWhereInput
    /**
     * Limit how many Subscriptions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Subscription upsert
   */
  export type SubscriptionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * The filter to search for the Subscription to update in case it exists.
     */
    where: SubscriptionWhereUniqueInput
    /**
     * In case the Subscription found by the `where` argument doesn't exist, create a new Subscription with this data.
     */
    create: XOR<SubscriptionCreateInput, SubscriptionUncheckedCreateInput>
    /**
     * In case the Subscription was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SubscriptionUpdateInput, SubscriptionUncheckedUpdateInput>
  }

  /**
   * Subscription delete
   */
  export type SubscriptionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter which Subscription to delete.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription deleteMany
   */
  export type SubscriptionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Subscriptions to delete
     */
    where?: SubscriptionWhereInput
    /**
     * Limit how many Subscriptions to delete.
     */
    limit?: number
  }

  /**
   * Subscription without action
   */
  export type SubscriptionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
  }


  /**
   * Model UsageCounter
   */

  export type AggregateUsageCounter = {
    _count: UsageCounterCountAggregateOutputType | null
    _avg: UsageCounterAvgAggregateOutputType | null
    _sum: UsageCounterSumAggregateOutputType | null
    _min: UsageCounterMinAggregateOutputType | null
    _max: UsageCounterMaxAggregateOutputType | null
  }

  export type UsageCounterAvgAggregateOutputType = {
    messageCount: number | null
  }

  export type UsageCounterSumAggregateOutputType = {
    messageCount: number | null
  }

  export type UsageCounterMinAggregateOutputType = {
    id: string | null
    businessId: string | null
    periodStart: Date | null
    periodEnd: Date | null
    messageCount: number | null
    limitNotifiedAt: Date | null
  }

  export type UsageCounterMaxAggregateOutputType = {
    id: string | null
    businessId: string | null
    periodStart: Date | null
    periodEnd: Date | null
    messageCount: number | null
    limitNotifiedAt: Date | null
  }

  export type UsageCounterCountAggregateOutputType = {
    id: number
    businessId: number
    periodStart: number
    periodEnd: number
    messageCount: number
    limitNotifiedAt: number
    _all: number
  }


  export type UsageCounterAvgAggregateInputType = {
    messageCount?: true
  }

  export type UsageCounterSumAggregateInputType = {
    messageCount?: true
  }

  export type UsageCounterMinAggregateInputType = {
    id?: true
    businessId?: true
    periodStart?: true
    periodEnd?: true
    messageCount?: true
    limitNotifiedAt?: true
  }

  export type UsageCounterMaxAggregateInputType = {
    id?: true
    businessId?: true
    periodStart?: true
    periodEnd?: true
    messageCount?: true
    limitNotifiedAt?: true
  }

  export type UsageCounterCountAggregateInputType = {
    id?: true
    businessId?: true
    periodStart?: true
    periodEnd?: true
    messageCount?: true
    limitNotifiedAt?: true
    _all?: true
  }

  export type UsageCounterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsageCounter to aggregate.
     */
    where?: UsageCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageCounters to fetch.
     */
    orderBy?: UsageCounterOrderByWithRelationInput | UsageCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsageCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UsageCounters
    **/
    _count?: true | UsageCounterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsageCounterAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsageCounterSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsageCounterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsageCounterMaxAggregateInputType
  }

  export type GetUsageCounterAggregateType<T extends UsageCounterAggregateArgs> = {
        [P in keyof T & keyof AggregateUsageCounter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsageCounter[P]>
      : GetScalarType<T[P], AggregateUsageCounter[P]>
  }




  export type UsageCounterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsageCounterWhereInput
    orderBy?: UsageCounterOrderByWithAggregationInput | UsageCounterOrderByWithAggregationInput[]
    by: UsageCounterScalarFieldEnum[] | UsageCounterScalarFieldEnum
    having?: UsageCounterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsageCounterCountAggregateInputType | true
    _avg?: UsageCounterAvgAggregateInputType
    _sum?: UsageCounterSumAggregateInputType
    _min?: UsageCounterMinAggregateInputType
    _max?: UsageCounterMaxAggregateInputType
  }

  export type UsageCounterGroupByOutputType = {
    id: string
    businessId: string
    periodStart: Date
    periodEnd: Date
    messageCount: number
    limitNotifiedAt: Date | null
    _count: UsageCounterCountAggregateOutputType | null
    _avg: UsageCounterAvgAggregateOutputType | null
    _sum: UsageCounterSumAggregateOutputType | null
    _min: UsageCounterMinAggregateOutputType | null
    _max: UsageCounterMaxAggregateOutputType | null
  }

  type GetUsageCounterGroupByPayload<T extends UsageCounterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsageCounterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsageCounterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsageCounterGroupByOutputType[P]>
            : GetScalarType<T[P], UsageCounterGroupByOutputType[P]>
        }
      >
    >


  export type UsageCounterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    periodEnd?: boolean
    messageCount?: boolean
    limitNotifiedAt?: boolean
  }, ExtArgs["result"]["usageCounter"]>

  export type UsageCounterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    periodEnd?: boolean
    messageCount?: boolean
    limitNotifiedAt?: boolean
  }, ExtArgs["result"]["usageCounter"]>

  export type UsageCounterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    periodEnd?: boolean
    messageCount?: boolean
    limitNotifiedAt?: boolean
  }, ExtArgs["result"]["usageCounter"]>

  export type UsageCounterSelectScalar = {
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    periodEnd?: boolean
    messageCount?: boolean
    limitNotifiedAt?: boolean
  }

  export type UsageCounterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "businessId" | "periodStart" | "periodEnd" | "messageCount" | "limitNotifiedAt", ExtArgs["result"]["usageCounter"]>

  export type $UsageCounterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UsageCounter"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      businessId: string
      periodStart: Date
      periodEnd: Date
      messageCount: number
      limitNotifiedAt: Date | null
    }, ExtArgs["result"]["usageCounter"]>
    composites: {}
  }

  type UsageCounterGetPayload<S extends boolean | null | undefined | UsageCounterDefaultArgs> = $Result.GetResult<Prisma.$UsageCounterPayload, S>

  type UsageCounterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsageCounterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsageCounterCountAggregateInputType | true
    }

  export interface UsageCounterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UsageCounter'], meta: { name: 'UsageCounter' } }
    /**
     * Find zero or one UsageCounter that matches the filter.
     * @param {UsageCounterFindUniqueArgs} args - Arguments to find a UsageCounter
     * @example
     * // Get one UsageCounter
     * const usageCounter = await prisma.usageCounter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsageCounterFindUniqueArgs>(args: SelectSubset<T, UsageCounterFindUniqueArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UsageCounter that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsageCounterFindUniqueOrThrowArgs} args - Arguments to find a UsageCounter
     * @example
     * // Get one UsageCounter
     * const usageCounter = await prisma.usageCounter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsageCounterFindUniqueOrThrowArgs>(args: SelectSubset<T, UsageCounterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UsageCounter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterFindFirstArgs} args - Arguments to find a UsageCounter
     * @example
     * // Get one UsageCounter
     * const usageCounter = await prisma.usageCounter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsageCounterFindFirstArgs>(args?: SelectSubset<T, UsageCounterFindFirstArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UsageCounter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterFindFirstOrThrowArgs} args - Arguments to find a UsageCounter
     * @example
     * // Get one UsageCounter
     * const usageCounter = await prisma.usageCounter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsageCounterFindFirstOrThrowArgs>(args?: SelectSubset<T, UsageCounterFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UsageCounters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UsageCounters
     * const usageCounters = await prisma.usageCounter.findMany()
     * 
     * // Get first 10 UsageCounters
     * const usageCounters = await prisma.usageCounter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usageCounterWithIdOnly = await prisma.usageCounter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsageCounterFindManyArgs>(args?: SelectSubset<T, UsageCounterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UsageCounter.
     * @param {UsageCounterCreateArgs} args - Arguments to create a UsageCounter.
     * @example
     * // Create one UsageCounter
     * const UsageCounter = await prisma.usageCounter.create({
     *   data: {
     *     // ... data to create a UsageCounter
     *   }
     * })
     * 
     */
    create<T extends UsageCounterCreateArgs>(args: SelectSubset<T, UsageCounterCreateArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UsageCounters.
     * @param {UsageCounterCreateManyArgs} args - Arguments to create many UsageCounters.
     * @example
     * // Create many UsageCounters
     * const usageCounter = await prisma.usageCounter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsageCounterCreateManyArgs>(args?: SelectSubset<T, UsageCounterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UsageCounters and returns the data saved in the database.
     * @param {UsageCounterCreateManyAndReturnArgs} args - Arguments to create many UsageCounters.
     * @example
     * // Create many UsageCounters
     * const usageCounter = await prisma.usageCounter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UsageCounters and only return the `id`
     * const usageCounterWithIdOnly = await prisma.usageCounter.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsageCounterCreateManyAndReturnArgs>(args?: SelectSubset<T, UsageCounterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UsageCounter.
     * @param {UsageCounterDeleteArgs} args - Arguments to delete one UsageCounter.
     * @example
     * // Delete one UsageCounter
     * const UsageCounter = await prisma.usageCounter.delete({
     *   where: {
     *     // ... filter to delete one UsageCounter
     *   }
     * })
     * 
     */
    delete<T extends UsageCounterDeleteArgs>(args: SelectSubset<T, UsageCounterDeleteArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UsageCounter.
     * @param {UsageCounterUpdateArgs} args - Arguments to update one UsageCounter.
     * @example
     * // Update one UsageCounter
     * const usageCounter = await prisma.usageCounter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsageCounterUpdateArgs>(args: SelectSubset<T, UsageCounterUpdateArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UsageCounters.
     * @param {UsageCounterDeleteManyArgs} args - Arguments to filter UsageCounters to delete.
     * @example
     * // Delete a few UsageCounters
     * const { count } = await prisma.usageCounter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsageCounterDeleteManyArgs>(args?: SelectSubset<T, UsageCounterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsageCounters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UsageCounters
     * const usageCounter = await prisma.usageCounter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsageCounterUpdateManyArgs>(args: SelectSubset<T, UsageCounterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsageCounters and returns the data updated in the database.
     * @param {UsageCounterUpdateManyAndReturnArgs} args - Arguments to update many UsageCounters.
     * @example
     * // Update many UsageCounters
     * const usageCounter = await prisma.usageCounter.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UsageCounters and only return the `id`
     * const usageCounterWithIdOnly = await prisma.usageCounter.updateManyAndReturn({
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
    updateManyAndReturn<T extends UsageCounterUpdateManyAndReturnArgs>(args: SelectSubset<T, UsageCounterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UsageCounter.
     * @param {UsageCounterUpsertArgs} args - Arguments to update or create a UsageCounter.
     * @example
     * // Update or create a UsageCounter
     * const usageCounter = await prisma.usageCounter.upsert({
     *   create: {
     *     // ... data to create a UsageCounter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UsageCounter we want to update
     *   }
     * })
     */
    upsert<T extends UsageCounterUpsertArgs>(args: SelectSubset<T, UsageCounterUpsertArgs<ExtArgs>>): Prisma__UsageCounterClient<$Result.GetResult<Prisma.$UsageCounterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UsageCounters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterCountArgs} args - Arguments to filter UsageCounters to count.
     * @example
     * // Count the number of UsageCounters
     * const count = await prisma.usageCounter.count({
     *   where: {
     *     // ... the filter for the UsageCounters we want to count
     *   }
     * })
    **/
    count<T extends UsageCounterCountArgs>(
      args?: Subset<T, UsageCounterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsageCounterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UsageCounter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UsageCounterAggregateArgs>(args: Subset<T, UsageCounterAggregateArgs>): Prisma.PrismaPromise<GetUsageCounterAggregateType<T>>

    /**
     * Group by UsageCounter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageCounterGroupByArgs} args - Group by arguments.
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
      T extends UsageCounterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsageCounterGroupByArgs['orderBy'] }
        : { orderBy?: UsageCounterGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UsageCounterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsageCounterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UsageCounter model
   */
  readonly fields: UsageCounterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UsageCounter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsageCounterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the UsageCounter model
   */
  interface UsageCounterFieldRefs {
    readonly id: FieldRef<"UsageCounter", 'String'>
    readonly businessId: FieldRef<"UsageCounter", 'String'>
    readonly periodStart: FieldRef<"UsageCounter", 'DateTime'>
    readonly periodEnd: FieldRef<"UsageCounter", 'DateTime'>
    readonly messageCount: FieldRef<"UsageCounter", 'Int'>
    readonly limitNotifiedAt: FieldRef<"UsageCounter", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UsageCounter findUnique
   */
  export type UsageCounterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * Filter, which UsageCounter to fetch.
     */
    where: UsageCounterWhereUniqueInput
  }

  /**
   * UsageCounter findUniqueOrThrow
   */
  export type UsageCounterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * Filter, which UsageCounter to fetch.
     */
    where: UsageCounterWhereUniqueInput
  }

  /**
   * UsageCounter findFirst
   */
  export type UsageCounterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * Filter, which UsageCounter to fetch.
     */
    where?: UsageCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageCounters to fetch.
     */
    orderBy?: UsageCounterOrderByWithRelationInput | UsageCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsageCounters.
     */
    cursor?: UsageCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsageCounters.
     */
    distinct?: UsageCounterScalarFieldEnum | UsageCounterScalarFieldEnum[]
  }

  /**
   * UsageCounter findFirstOrThrow
   */
  export type UsageCounterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * Filter, which UsageCounter to fetch.
     */
    where?: UsageCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageCounters to fetch.
     */
    orderBy?: UsageCounterOrderByWithRelationInput | UsageCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsageCounters.
     */
    cursor?: UsageCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsageCounters.
     */
    distinct?: UsageCounterScalarFieldEnum | UsageCounterScalarFieldEnum[]
  }

  /**
   * UsageCounter findMany
   */
  export type UsageCounterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * Filter, which UsageCounters to fetch.
     */
    where?: UsageCounterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageCounters to fetch.
     */
    orderBy?: UsageCounterOrderByWithRelationInput | UsageCounterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UsageCounters.
     */
    cursor?: UsageCounterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageCounters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageCounters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsageCounters.
     */
    distinct?: UsageCounterScalarFieldEnum | UsageCounterScalarFieldEnum[]
  }

  /**
   * UsageCounter create
   */
  export type UsageCounterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * The data needed to create a UsageCounter.
     */
    data: XOR<UsageCounterCreateInput, UsageCounterUncheckedCreateInput>
  }

  /**
   * UsageCounter createMany
   */
  export type UsageCounterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UsageCounters.
     */
    data: UsageCounterCreateManyInput | UsageCounterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UsageCounter createManyAndReturn
   */
  export type UsageCounterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * The data used to create many UsageCounters.
     */
    data: UsageCounterCreateManyInput | UsageCounterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UsageCounter update
   */
  export type UsageCounterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * The data needed to update a UsageCounter.
     */
    data: XOR<UsageCounterUpdateInput, UsageCounterUncheckedUpdateInput>
    /**
     * Choose, which UsageCounter to update.
     */
    where: UsageCounterWhereUniqueInput
  }

  /**
   * UsageCounter updateMany
   */
  export type UsageCounterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UsageCounters.
     */
    data: XOR<UsageCounterUpdateManyMutationInput, UsageCounterUncheckedUpdateManyInput>
    /**
     * Filter which UsageCounters to update
     */
    where?: UsageCounterWhereInput
    /**
     * Limit how many UsageCounters to update.
     */
    limit?: number
  }

  /**
   * UsageCounter updateManyAndReturn
   */
  export type UsageCounterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * The data used to update UsageCounters.
     */
    data: XOR<UsageCounterUpdateManyMutationInput, UsageCounterUncheckedUpdateManyInput>
    /**
     * Filter which UsageCounters to update
     */
    where?: UsageCounterWhereInput
    /**
     * Limit how many UsageCounters to update.
     */
    limit?: number
  }

  /**
   * UsageCounter upsert
   */
  export type UsageCounterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * The filter to search for the UsageCounter to update in case it exists.
     */
    where: UsageCounterWhereUniqueInput
    /**
     * In case the UsageCounter found by the `where` argument doesn't exist, create a new UsageCounter with this data.
     */
    create: XOR<UsageCounterCreateInput, UsageCounterUncheckedCreateInput>
    /**
     * In case the UsageCounter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsageCounterUpdateInput, UsageCounterUncheckedUpdateInput>
  }

  /**
   * UsageCounter delete
   */
  export type UsageCounterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
    /**
     * Filter which UsageCounter to delete.
     */
    where: UsageCounterWhereUniqueInput
  }

  /**
   * UsageCounter deleteMany
   */
  export type UsageCounterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsageCounters to delete
     */
    where?: UsageCounterWhereInput
    /**
     * Limit how many UsageCounters to delete.
     */
    limit?: number
  }

  /**
   * UsageCounter without action
   */
  export type UsageCounterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageCounter
     */
    select?: UsageCounterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageCounter
     */
    omit?: UsageCounterOmit<ExtArgs> | null
  }


  /**
   * Model UsageTopup
   */

  export type AggregateUsageTopup = {
    _count: UsageTopupCountAggregateOutputType | null
    _avg: UsageTopupAvgAggregateOutputType | null
    _sum: UsageTopupSumAggregateOutputType | null
    _min: UsageTopupMinAggregateOutputType | null
    _max: UsageTopupMaxAggregateOutputType | null
  }

  export type UsageTopupAvgAggregateOutputType = {
    extraMessages: number | null
  }

  export type UsageTopupSumAggregateOutputType = {
    extraMessages: number | null
  }

  export type UsageTopupMinAggregateOutputType = {
    id: string | null
    businessId: string | null
    periodStart: Date | null
    extraMessages: number | null
    paddleTransactionId: string | null
    createdAt: Date | null
  }

  export type UsageTopupMaxAggregateOutputType = {
    id: string | null
    businessId: string | null
    periodStart: Date | null
    extraMessages: number | null
    paddleTransactionId: string | null
    createdAt: Date | null
  }

  export type UsageTopupCountAggregateOutputType = {
    id: number
    businessId: number
    periodStart: number
    extraMessages: number
    paddleTransactionId: number
    createdAt: number
    _all: number
  }


  export type UsageTopupAvgAggregateInputType = {
    extraMessages?: true
  }

  export type UsageTopupSumAggregateInputType = {
    extraMessages?: true
  }

  export type UsageTopupMinAggregateInputType = {
    id?: true
    businessId?: true
    periodStart?: true
    extraMessages?: true
    paddleTransactionId?: true
    createdAt?: true
  }

  export type UsageTopupMaxAggregateInputType = {
    id?: true
    businessId?: true
    periodStart?: true
    extraMessages?: true
    paddleTransactionId?: true
    createdAt?: true
  }

  export type UsageTopupCountAggregateInputType = {
    id?: true
    businessId?: true
    periodStart?: true
    extraMessages?: true
    paddleTransactionId?: true
    createdAt?: true
    _all?: true
  }

  export type UsageTopupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsageTopup to aggregate.
     */
    where?: UsageTopupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageTopups to fetch.
     */
    orderBy?: UsageTopupOrderByWithRelationInput | UsageTopupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsageTopupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageTopups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageTopups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UsageTopups
    **/
    _count?: true | UsageTopupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsageTopupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsageTopupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsageTopupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsageTopupMaxAggregateInputType
  }

  export type GetUsageTopupAggregateType<T extends UsageTopupAggregateArgs> = {
        [P in keyof T & keyof AggregateUsageTopup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsageTopup[P]>
      : GetScalarType<T[P], AggregateUsageTopup[P]>
  }




  export type UsageTopupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsageTopupWhereInput
    orderBy?: UsageTopupOrderByWithAggregationInput | UsageTopupOrderByWithAggregationInput[]
    by: UsageTopupScalarFieldEnum[] | UsageTopupScalarFieldEnum
    having?: UsageTopupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsageTopupCountAggregateInputType | true
    _avg?: UsageTopupAvgAggregateInputType
    _sum?: UsageTopupSumAggregateInputType
    _min?: UsageTopupMinAggregateInputType
    _max?: UsageTopupMaxAggregateInputType
  }

  export type UsageTopupGroupByOutputType = {
    id: string
    businessId: string
    periodStart: Date
    extraMessages: number
    paddleTransactionId: string
    createdAt: Date
    _count: UsageTopupCountAggregateOutputType | null
    _avg: UsageTopupAvgAggregateOutputType | null
    _sum: UsageTopupSumAggregateOutputType | null
    _min: UsageTopupMinAggregateOutputType | null
    _max: UsageTopupMaxAggregateOutputType | null
  }

  type GetUsageTopupGroupByPayload<T extends UsageTopupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsageTopupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsageTopupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsageTopupGroupByOutputType[P]>
            : GetScalarType<T[P], UsageTopupGroupByOutputType[P]>
        }
      >
    >


  export type UsageTopupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    extraMessages?: boolean
    paddleTransactionId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["usageTopup"]>

  export type UsageTopupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    extraMessages?: boolean
    paddleTransactionId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["usageTopup"]>

  export type UsageTopupSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    extraMessages?: boolean
    paddleTransactionId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["usageTopup"]>

  export type UsageTopupSelectScalar = {
    id?: boolean
    businessId?: boolean
    periodStart?: boolean
    extraMessages?: boolean
    paddleTransactionId?: boolean
    createdAt?: boolean
  }

  export type UsageTopupOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "businessId" | "periodStart" | "extraMessages" | "paddleTransactionId" | "createdAt", ExtArgs["result"]["usageTopup"]>

  export type $UsageTopupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UsageTopup"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      businessId: string
      periodStart: Date
      extraMessages: number
      paddleTransactionId: string
      createdAt: Date
    }, ExtArgs["result"]["usageTopup"]>
    composites: {}
  }

  type UsageTopupGetPayload<S extends boolean | null | undefined | UsageTopupDefaultArgs> = $Result.GetResult<Prisma.$UsageTopupPayload, S>

  type UsageTopupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsageTopupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsageTopupCountAggregateInputType | true
    }

  export interface UsageTopupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UsageTopup'], meta: { name: 'UsageTopup' } }
    /**
     * Find zero or one UsageTopup that matches the filter.
     * @param {UsageTopupFindUniqueArgs} args - Arguments to find a UsageTopup
     * @example
     * // Get one UsageTopup
     * const usageTopup = await prisma.usageTopup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsageTopupFindUniqueArgs>(args: SelectSubset<T, UsageTopupFindUniqueArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UsageTopup that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsageTopupFindUniqueOrThrowArgs} args - Arguments to find a UsageTopup
     * @example
     * // Get one UsageTopup
     * const usageTopup = await prisma.usageTopup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsageTopupFindUniqueOrThrowArgs>(args: SelectSubset<T, UsageTopupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UsageTopup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupFindFirstArgs} args - Arguments to find a UsageTopup
     * @example
     * // Get one UsageTopup
     * const usageTopup = await prisma.usageTopup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsageTopupFindFirstArgs>(args?: SelectSubset<T, UsageTopupFindFirstArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UsageTopup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupFindFirstOrThrowArgs} args - Arguments to find a UsageTopup
     * @example
     * // Get one UsageTopup
     * const usageTopup = await prisma.usageTopup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsageTopupFindFirstOrThrowArgs>(args?: SelectSubset<T, UsageTopupFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UsageTopups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UsageTopups
     * const usageTopups = await prisma.usageTopup.findMany()
     * 
     * // Get first 10 UsageTopups
     * const usageTopups = await prisma.usageTopup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usageTopupWithIdOnly = await prisma.usageTopup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsageTopupFindManyArgs>(args?: SelectSubset<T, UsageTopupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UsageTopup.
     * @param {UsageTopupCreateArgs} args - Arguments to create a UsageTopup.
     * @example
     * // Create one UsageTopup
     * const UsageTopup = await prisma.usageTopup.create({
     *   data: {
     *     // ... data to create a UsageTopup
     *   }
     * })
     * 
     */
    create<T extends UsageTopupCreateArgs>(args: SelectSubset<T, UsageTopupCreateArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UsageTopups.
     * @param {UsageTopupCreateManyArgs} args - Arguments to create many UsageTopups.
     * @example
     * // Create many UsageTopups
     * const usageTopup = await prisma.usageTopup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsageTopupCreateManyArgs>(args?: SelectSubset<T, UsageTopupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UsageTopups and returns the data saved in the database.
     * @param {UsageTopupCreateManyAndReturnArgs} args - Arguments to create many UsageTopups.
     * @example
     * // Create many UsageTopups
     * const usageTopup = await prisma.usageTopup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UsageTopups and only return the `id`
     * const usageTopupWithIdOnly = await prisma.usageTopup.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsageTopupCreateManyAndReturnArgs>(args?: SelectSubset<T, UsageTopupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UsageTopup.
     * @param {UsageTopupDeleteArgs} args - Arguments to delete one UsageTopup.
     * @example
     * // Delete one UsageTopup
     * const UsageTopup = await prisma.usageTopup.delete({
     *   where: {
     *     // ... filter to delete one UsageTopup
     *   }
     * })
     * 
     */
    delete<T extends UsageTopupDeleteArgs>(args: SelectSubset<T, UsageTopupDeleteArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UsageTopup.
     * @param {UsageTopupUpdateArgs} args - Arguments to update one UsageTopup.
     * @example
     * // Update one UsageTopup
     * const usageTopup = await prisma.usageTopup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsageTopupUpdateArgs>(args: SelectSubset<T, UsageTopupUpdateArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UsageTopups.
     * @param {UsageTopupDeleteManyArgs} args - Arguments to filter UsageTopups to delete.
     * @example
     * // Delete a few UsageTopups
     * const { count } = await prisma.usageTopup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsageTopupDeleteManyArgs>(args?: SelectSubset<T, UsageTopupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsageTopups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UsageTopups
     * const usageTopup = await prisma.usageTopup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsageTopupUpdateManyArgs>(args: SelectSubset<T, UsageTopupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UsageTopups and returns the data updated in the database.
     * @param {UsageTopupUpdateManyAndReturnArgs} args - Arguments to update many UsageTopups.
     * @example
     * // Update many UsageTopups
     * const usageTopup = await prisma.usageTopup.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UsageTopups and only return the `id`
     * const usageTopupWithIdOnly = await prisma.usageTopup.updateManyAndReturn({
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
    updateManyAndReturn<T extends UsageTopupUpdateManyAndReturnArgs>(args: SelectSubset<T, UsageTopupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UsageTopup.
     * @param {UsageTopupUpsertArgs} args - Arguments to update or create a UsageTopup.
     * @example
     * // Update or create a UsageTopup
     * const usageTopup = await prisma.usageTopup.upsert({
     *   create: {
     *     // ... data to create a UsageTopup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UsageTopup we want to update
     *   }
     * })
     */
    upsert<T extends UsageTopupUpsertArgs>(args: SelectSubset<T, UsageTopupUpsertArgs<ExtArgs>>): Prisma__UsageTopupClient<$Result.GetResult<Prisma.$UsageTopupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UsageTopups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupCountArgs} args - Arguments to filter UsageTopups to count.
     * @example
     * // Count the number of UsageTopups
     * const count = await prisma.usageTopup.count({
     *   where: {
     *     // ... the filter for the UsageTopups we want to count
     *   }
     * })
    **/
    count<T extends UsageTopupCountArgs>(
      args?: Subset<T, UsageTopupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsageTopupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UsageTopup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UsageTopupAggregateArgs>(args: Subset<T, UsageTopupAggregateArgs>): Prisma.PrismaPromise<GetUsageTopupAggregateType<T>>

    /**
     * Group by UsageTopup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsageTopupGroupByArgs} args - Group by arguments.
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
      T extends UsageTopupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsageTopupGroupByArgs['orderBy'] }
        : { orderBy?: UsageTopupGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UsageTopupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsageTopupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UsageTopup model
   */
  readonly fields: UsageTopupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UsageTopup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsageTopupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the UsageTopup model
   */
  interface UsageTopupFieldRefs {
    readonly id: FieldRef<"UsageTopup", 'String'>
    readonly businessId: FieldRef<"UsageTopup", 'String'>
    readonly periodStart: FieldRef<"UsageTopup", 'DateTime'>
    readonly extraMessages: FieldRef<"UsageTopup", 'Int'>
    readonly paddleTransactionId: FieldRef<"UsageTopup", 'String'>
    readonly createdAt: FieldRef<"UsageTopup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UsageTopup findUnique
   */
  export type UsageTopupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * Filter, which UsageTopup to fetch.
     */
    where: UsageTopupWhereUniqueInput
  }

  /**
   * UsageTopup findUniqueOrThrow
   */
  export type UsageTopupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * Filter, which UsageTopup to fetch.
     */
    where: UsageTopupWhereUniqueInput
  }

  /**
   * UsageTopup findFirst
   */
  export type UsageTopupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * Filter, which UsageTopup to fetch.
     */
    where?: UsageTopupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageTopups to fetch.
     */
    orderBy?: UsageTopupOrderByWithRelationInput | UsageTopupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsageTopups.
     */
    cursor?: UsageTopupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageTopups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageTopups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsageTopups.
     */
    distinct?: UsageTopupScalarFieldEnum | UsageTopupScalarFieldEnum[]
  }

  /**
   * UsageTopup findFirstOrThrow
   */
  export type UsageTopupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * Filter, which UsageTopup to fetch.
     */
    where?: UsageTopupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageTopups to fetch.
     */
    orderBy?: UsageTopupOrderByWithRelationInput | UsageTopupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UsageTopups.
     */
    cursor?: UsageTopupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageTopups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageTopups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsageTopups.
     */
    distinct?: UsageTopupScalarFieldEnum | UsageTopupScalarFieldEnum[]
  }

  /**
   * UsageTopup findMany
   */
  export type UsageTopupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * Filter, which UsageTopups to fetch.
     */
    where?: UsageTopupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UsageTopups to fetch.
     */
    orderBy?: UsageTopupOrderByWithRelationInput | UsageTopupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UsageTopups.
     */
    cursor?: UsageTopupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UsageTopups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UsageTopups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UsageTopups.
     */
    distinct?: UsageTopupScalarFieldEnum | UsageTopupScalarFieldEnum[]
  }

  /**
   * UsageTopup create
   */
  export type UsageTopupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * The data needed to create a UsageTopup.
     */
    data: XOR<UsageTopupCreateInput, UsageTopupUncheckedCreateInput>
  }

  /**
   * UsageTopup createMany
   */
  export type UsageTopupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UsageTopups.
     */
    data: UsageTopupCreateManyInput | UsageTopupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UsageTopup createManyAndReturn
   */
  export type UsageTopupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * The data used to create many UsageTopups.
     */
    data: UsageTopupCreateManyInput | UsageTopupCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UsageTopup update
   */
  export type UsageTopupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * The data needed to update a UsageTopup.
     */
    data: XOR<UsageTopupUpdateInput, UsageTopupUncheckedUpdateInput>
    /**
     * Choose, which UsageTopup to update.
     */
    where: UsageTopupWhereUniqueInput
  }

  /**
   * UsageTopup updateMany
   */
  export type UsageTopupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UsageTopups.
     */
    data: XOR<UsageTopupUpdateManyMutationInput, UsageTopupUncheckedUpdateManyInput>
    /**
     * Filter which UsageTopups to update
     */
    where?: UsageTopupWhereInput
    /**
     * Limit how many UsageTopups to update.
     */
    limit?: number
  }

  /**
   * UsageTopup updateManyAndReturn
   */
  export type UsageTopupUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * The data used to update UsageTopups.
     */
    data: XOR<UsageTopupUpdateManyMutationInput, UsageTopupUncheckedUpdateManyInput>
    /**
     * Filter which UsageTopups to update
     */
    where?: UsageTopupWhereInput
    /**
     * Limit how many UsageTopups to update.
     */
    limit?: number
  }

  /**
   * UsageTopup upsert
   */
  export type UsageTopupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * The filter to search for the UsageTopup to update in case it exists.
     */
    where: UsageTopupWhereUniqueInput
    /**
     * In case the UsageTopup found by the `where` argument doesn't exist, create a new UsageTopup with this data.
     */
    create: XOR<UsageTopupCreateInput, UsageTopupUncheckedCreateInput>
    /**
     * In case the UsageTopup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsageTopupUpdateInput, UsageTopupUncheckedUpdateInput>
  }

  /**
   * UsageTopup delete
   */
  export type UsageTopupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
    /**
     * Filter which UsageTopup to delete.
     */
    where: UsageTopupWhereUniqueInput
  }

  /**
   * UsageTopup deleteMany
   */
  export type UsageTopupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UsageTopups to delete
     */
    where?: UsageTopupWhereInput
    /**
     * Limit how many UsageTopups to delete.
     */
    limit?: number
  }

  /**
   * UsageTopup without action
   */
  export type UsageTopupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsageTopup
     */
    select?: UsageTopupSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UsageTopup
     */
    omit?: UsageTopupOmit<ExtArgs> | null
  }


  /**
   * Model KafkaEvent
   */

  export type AggregateKafkaEvent = {
    _count: KafkaEventCountAggregateOutputType | null
    _avg: KafkaEventAvgAggregateOutputType | null
    _sum: KafkaEventSumAggregateOutputType | null
    _min: KafkaEventMinAggregateOutputType | null
    _max: KafkaEventMaxAggregateOutputType | null
  }

  export type KafkaEventAvgAggregateOutputType = {
    retryCount: number | null
  }

  export type KafkaEventSumAggregateOutputType = {
    retryCount: number | null
  }

  export type KafkaEventMinAggregateOutputType = {
    id: string | null
    eventType: string | null
    aggregateId: string | null
    status: $Enums.OutboxStatus | null
    retryCount: number | null
    createdAt: Date | null
    processingStartedAt: Date | null
    publishedAt: Date | null
  }

  export type KafkaEventMaxAggregateOutputType = {
    id: string | null
    eventType: string | null
    aggregateId: string | null
    status: $Enums.OutboxStatus | null
    retryCount: number | null
    createdAt: Date | null
    processingStartedAt: Date | null
    publishedAt: Date | null
  }

  export type KafkaEventCountAggregateOutputType = {
    id: number
    eventType: number
    aggregateId: number
    payload: number
    status: number
    retryCount: number
    createdAt: number
    processingStartedAt: number
    publishedAt: number
    _all: number
  }


  export type KafkaEventAvgAggregateInputType = {
    retryCount?: true
  }

  export type KafkaEventSumAggregateInputType = {
    retryCount?: true
  }

  export type KafkaEventMinAggregateInputType = {
    id?: true
    eventType?: true
    aggregateId?: true
    status?: true
    retryCount?: true
    createdAt?: true
    processingStartedAt?: true
    publishedAt?: true
  }

  export type KafkaEventMaxAggregateInputType = {
    id?: true
    eventType?: true
    aggregateId?: true
    status?: true
    retryCount?: true
    createdAt?: true
    processingStartedAt?: true
    publishedAt?: true
  }

  export type KafkaEventCountAggregateInputType = {
    id?: true
    eventType?: true
    aggregateId?: true
    payload?: true
    status?: true
    retryCount?: true
    createdAt?: true
    processingStartedAt?: true
    publishedAt?: true
    _all?: true
  }

  export type KafkaEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KafkaEvent to aggregate.
     */
    where?: KafkaEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KafkaEvents to fetch.
     */
    orderBy?: KafkaEventOrderByWithRelationInput | KafkaEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KafkaEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KafkaEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KafkaEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KafkaEvents
    **/
    _count?: true | KafkaEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KafkaEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KafkaEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KafkaEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KafkaEventMaxAggregateInputType
  }

  export type GetKafkaEventAggregateType<T extends KafkaEventAggregateArgs> = {
        [P in keyof T & keyof AggregateKafkaEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKafkaEvent[P]>
      : GetScalarType<T[P], AggregateKafkaEvent[P]>
  }




  export type KafkaEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KafkaEventWhereInput
    orderBy?: KafkaEventOrderByWithAggregationInput | KafkaEventOrderByWithAggregationInput[]
    by: KafkaEventScalarFieldEnum[] | KafkaEventScalarFieldEnum
    having?: KafkaEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KafkaEventCountAggregateInputType | true
    _avg?: KafkaEventAvgAggregateInputType
    _sum?: KafkaEventSumAggregateInputType
    _min?: KafkaEventMinAggregateInputType
    _max?: KafkaEventMaxAggregateInputType
  }

  export type KafkaEventGroupByOutputType = {
    id: string
    eventType: string
    aggregateId: string
    payload: JsonValue
    status: $Enums.OutboxStatus
    retryCount: number
    createdAt: Date
    processingStartedAt: Date | null
    publishedAt: Date | null
    _count: KafkaEventCountAggregateOutputType | null
    _avg: KafkaEventAvgAggregateOutputType | null
    _sum: KafkaEventSumAggregateOutputType | null
    _min: KafkaEventMinAggregateOutputType | null
    _max: KafkaEventMaxAggregateOutputType | null
  }

  type GetKafkaEventGroupByPayload<T extends KafkaEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KafkaEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KafkaEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KafkaEventGroupByOutputType[P]>
            : GetScalarType<T[P], KafkaEventGroupByOutputType[P]>
        }
      >
    >


  export type KafkaEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    aggregateId?: boolean
    payload?: boolean
    status?: boolean
    retryCount?: boolean
    createdAt?: boolean
    processingStartedAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["kafkaEvent"]>

  export type KafkaEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    aggregateId?: boolean
    payload?: boolean
    status?: boolean
    retryCount?: boolean
    createdAt?: boolean
    processingStartedAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["kafkaEvent"]>

  export type KafkaEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    eventType?: boolean
    aggregateId?: boolean
    payload?: boolean
    status?: boolean
    retryCount?: boolean
    createdAt?: boolean
    processingStartedAt?: boolean
    publishedAt?: boolean
  }, ExtArgs["result"]["kafkaEvent"]>

  export type KafkaEventSelectScalar = {
    id?: boolean
    eventType?: boolean
    aggregateId?: boolean
    payload?: boolean
    status?: boolean
    retryCount?: boolean
    createdAt?: boolean
    processingStartedAt?: boolean
    publishedAt?: boolean
  }

  export type KafkaEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "eventType" | "aggregateId" | "payload" | "status" | "retryCount" | "createdAt" | "processingStartedAt" | "publishedAt", ExtArgs["result"]["kafkaEvent"]>

  export type $KafkaEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KafkaEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      eventType: string
      aggregateId: string
      payload: Prisma.JsonValue
      status: $Enums.OutboxStatus
      retryCount: number
      createdAt: Date
      processingStartedAt: Date | null
      publishedAt: Date | null
    }, ExtArgs["result"]["kafkaEvent"]>
    composites: {}
  }

  type KafkaEventGetPayload<S extends boolean | null | undefined | KafkaEventDefaultArgs> = $Result.GetResult<Prisma.$KafkaEventPayload, S>

  type KafkaEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KafkaEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KafkaEventCountAggregateInputType | true
    }

  export interface KafkaEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KafkaEvent'], meta: { name: 'KafkaEvent' } }
    /**
     * Find zero or one KafkaEvent that matches the filter.
     * @param {KafkaEventFindUniqueArgs} args - Arguments to find a KafkaEvent
     * @example
     * // Get one KafkaEvent
     * const kafkaEvent = await prisma.kafkaEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KafkaEventFindUniqueArgs>(args: SelectSubset<T, KafkaEventFindUniqueArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KafkaEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KafkaEventFindUniqueOrThrowArgs} args - Arguments to find a KafkaEvent
     * @example
     * // Get one KafkaEvent
     * const kafkaEvent = await prisma.kafkaEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KafkaEventFindUniqueOrThrowArgs>(args: SelectSubset<T, KafkaEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KafkaEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventFindFirstArgs} args - Arguments to find a KafkaEvent
     * @example
     * // Get one KafkaEvent
     * const kafkaEvent = await prisma.kafkaEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KafkaEventFindFirstArgs>(args?: SelectSubset<T, KafkaEventFindFirstArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KafkaEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventFindFirstOrThrowArgs} args - Arguments to find a KafkaEvent
     * @example
     * // Get one KafkaEvent
     * const kafkaEvent = await prisma.kafkaEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KafkaEventFindFirstOrThrowArgs>(args?: SelectSubset<T, KafkaEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KafkaEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KafkaEvents
     * const kafkaEvents = await prisma.kafkaEvent.findMany()
     * 
     * // Get first 10 KafkaEvents
     * const kafkaEvents = await prisma.kafkaEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kafkaEventWithIdOnly = await prisma.kafkaEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KafkaEventFindManyArgs>(args?: SelectSubset<T, KafkaEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KafkaEvent.
     * @param {KafkaEventCreateArgs} args - Arguments to create a KafkaEvent.
     * @example
     * // Create one KafkaEvent
     * const KafkaEvent = await prisma.kafkaEvent.create({
     *   data: {
     *     // ... data to create a KafkaEvent
     *   }
     * })
     * 
     */
    create<T extends KafkaEventCreateArgs>(args: SelectSubset<T, KafkaEventCreateArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KafkaEvents.
     * @param {KafkaEventCreateManyArgs} args - Arguments to create many KafkaEvents.
     * @example
     * // Create many KafkaEvents
     * const kafkaEvent = await prisma.kafkaEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KafkaEventCreateManyArgs>(args?: SelectSubset<T, KafkaEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KafkaEvents and returns the data saved in the database.
     * @param {KafkaEventCreateManyAndReturnArgs} args - Arguments to create many KafkaEvents.
     * @example
     * // Create many KafkaEvents
     * const kafkaEvent = await prisma.kafkaEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KafkaEvents and only return the `id`
     * const kafkaEventWithIdOnly = await prisma.kafkaEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KafkaEventCreateManyAndReturnArgs>(args?: SelectSubset<T, KafkaEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a KafkaEvent.
     * @param {KafkaEventDeleteArgs} args - Arguments to delete one KafkaEvent.
     * @example
     * // Delete one KafkaEvent
     * const KafkaEvent = await prisma.kafkaEvent.delete({
     *   where: {
     *     // ... filter to delete one KafkaEvent
     *   }
     * })
     * 
     */
    delete<T extends KafkaEventDeleteArgs>(args: SelectSubset<T, KafkaEventDeleteArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KafkaEvent.
     * @param {KafkaEventUpdateArgs} args - Arguments to update one KafkaEvent.
     * @example
     * // Update one KafkaEvent
     * const kafkaEvent = await prisma.kafkaEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KafkaEventUpdateArgs>(args: SelectSubset<T, KafkaEventUpdateArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KafkaEvents.
     * @param {KafkaEventDeleteManyArgs} args - Arguments to filter KafkaEvents to delete.
     * @example
     * // Delete a few KafkaEvents
     * const { count } = await prisma.kafkaEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KafkaEventDeleteManyArgs>(args?: SelectSubset<T, KafkaEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KafkaEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KafkaEvents
     * const kafkaEvent = await prisma.kafkaEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KafkaEventUpdateManyArgs>(args: SelectSubset<T, KafkaEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KafkaEvents and returns the data updated in the database.
     * @param {KafkaEventUpdateManyAndReturnArgs} args - Arguments to update many KafkaEvents.
     * @example
     * // Update many KafkaEvents
     * const kafkaEvent = await prisma.kafkaEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more KafkaEvents and only return the `id`
     * const kafkaEventWithIdOnly = await prisma.kafkaEvent.updateManyAndReturn({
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
    updateManyAndReturn<T extends KafkaEventUpdateManyAndReturnArgs>(args: SelectSubset<T, KafkaEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one KafkaEvent.
     * @param {KafkaEventUpsertArgs} args - Arguments to update or create a KafkaEvent.
     * @example
     * // Update or create a KafkaEvent
     * const kafkaEvent = await prisma.kafkaEvent.upsert({
     *   create: {
     *     // ... data to create a KafkaEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KafkaEvent we want to update
     *   }
     * })
     */
    upsert<T extends KafkaEventUpsertArgs>(args: SelectSubset<T, KafkaEventUpsertArgs<ExtArgs>>): Prisma__KafkaEventClient<$Result.GetResult<Prisma.$KafkaEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of KafkaEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventCountArgs} args - Arguments to filter KafkaEvents to count.
     * @example
     * // Count the number of KafkaEvents
     * const count = await prisma.kafkaEvent.count({
     *   where: {
     *     // ... the filter for the KafkaEvents we want to count
     *   }
     * })
    **/
    count<T extends KafkaEventCountArgs>(
      args?: Subset<T, KafkaEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KafkaEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KafkaEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KafkaEventAggregateArgs>(args: Subset<T, KafkaEventAggregateArgs>): Prisma.PrismaPromise<GetKafkaEventAggregateType<T>>

    /**
     * Group by KafkaEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KafkaEventGroupByArgs} args - Group by arguments.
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
      T extends KafkaEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KafkaEventGroupByArgs['orderBy'] }
        : { orderBy?: KafkaEventGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KafkaEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKafkaEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KafkaEvent model
   */
  readonly fields: KafkaEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KafkaEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KafkaEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the KafkaEvent model
   */
  interface KafkaEventFieldRefs {
    readonly id: FieldRef<"KafkaEvent", 'String'>
    readonly eventType: FieldRef<"KafkaEvent", 'String'>
    readonly aggregateId: FieldRef<"KafkaEvent", 'String'>
    readonly payload: FieldRef<"KafkaEvent", 'Json'>
    readonly status: FieldRef<"KafkaEvent", 'OutboxStatus'>
    readonly retryCount: FieldRef<"KafkaEvent", 'Int'>
    readonly createdAt: FieldRef<"KafkaEvent", 'DateTime'>
    readonly processingStartedAt: FieldRef<"KafkaEvent", 'DateTime'>
    readonly publishedAt: FieldRef<"KafkaEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KafkaEvent findUnique
   */
  export type KafkaEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * Filter, which KafkaEvent to fetch.
     */
    where: KafkaEventWhereUniqueInput
  }

  /**
   * KafkaEvent findUniqueOrThrow
   */
  export type KafkaEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * Filter, which KafkaEvent to fetch.
     */
    where: KafkaEventWhereUniqueInput
  }

  /**
   * KafkaEvent findFirst
   */
  export type KafkaEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * Filter, which KafkaEvent to fetch.
     */
    where?: KafkaEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KafkaEvents to fetch.
     */
    orderBy?: KafkaEventOrderByWithRelationInput | KafkaEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KafkaEvents.
     */
    cursor?: KafkaEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KafkaEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KafkaEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KafkaEvents.
     */
    distinct?: KafkaEventScalarFieldEnum | KafkaEventScalarFieldEnum[]
  }

  /**
   * KafkaEvent findFirstOrThrow
   */
  export type KafkaEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * Filter, which KafkaEvent to fetch.
     */
    where?: KafkaEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KafkaEvents to fetch.
     */
    orderBy?: KafkaEventOrderByWithRelationInput | KafkaEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KafkaEvents.
     */
    cursor?: KafkaEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KafkaEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KafkaEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KafkaEvents.
     */
    distinct?: KafkaEventScalarFieldEnum | KafkaEventScalarFieldEnum[]
  }

  /**
   * KafkaEvent findMany
   */
  export type KafkaEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * Filter, which KafkaEvents to fetch.
     */
    where?: KafkaEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KafkaEvents to fetch.
     */
    orderBy?: KafkaEventOrderByWithRelationInput | KafkaEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KafkaEvents.
     */
    cursor?: KafkaEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KafkaEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KafkaEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KafkaEvents.
     */
    distinct?: KafkaEventScalarFieldEnum | KafkaEventScalarFieldEnum[]
  }

  /**
   * KafkaEvent create
   */
  export type KafkaEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * The data needed to create a KafkaEvent.
     */
    data: XOR<KafkaEventCreateInput, KafkaEventUncheckedCreateInput>
  }

  /**
   * KafkaEvent createMany
   */
  export type KafkaEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KafkaEvents.
     */
    data: KafkaEventCreateManyInput | KafkaEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * KafkaEvent createManyAndReturn
   */
  export type KafkaEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * The data used to create many KafkaEvents.
     */
    data: KafkaEventCreateManyInput | KafkaEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * KafkaEvent update
   */
  export type KafkaEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * The data needed to update a KafkaEvent.
     */
    data: XOR<KafkaEventUpdateInput, KafkaEventUncheckedUpdateInput>
    /**
     * Choose, which KafkaEvent to update.
     */
    where: KafkaEventWhereUniqueInput
  }

  /**
   * KafkaEvent updateMany
   */
  export type KafkaEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KafkaEvents.
     */
    data: XOR<KafkaEventUpdateManyMutationInput, KafkaEventUncheckedUpdateManyInput>
    /**
     * Filter which KafkaEvents to update
     */
    where?: KafkaEventWhereInput
    /**
     * Limit how many KafkaEvents to update.
     */
    limit?: number
  }

  /**
   * KafkaEvent updateManyAndReturn
   */
  export type KafkaEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * The data used to update KafkaEvents.
     */
    data: XOR<KafkaEventUpdateManyMutationInput, KafkaEventUncheckedUpdateManyInput>
    /**
     * Filter which KafkaEvents to update
     */
    where?: KafkaEventWhereInput
    /**
     * Limit how many KafkaEvents to update.
     */
    limit?: number
  }

  /**
   * KafkaEvent upsert
   */
  export type KafkaEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * The filter to search for the KafkaEvent to update in case it exists.
     */
    where: KafkaEventWhereUniqueInput
    /**
     * In case the KafkaEvent found by the `where` argument doesn't exist, create a new KafkaEvent with this data.
     */
    create: XOR<KafkaEventCreateInput, KafkaEventUncheckedCreateInput>
    /**
     * In case the KafkaEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KafkaEventUpdateInput, KafkaEventUncheckedUpdateInput>
  }

  /**
   * KafkaEvent delete
   */
  export type KafkaEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
    /**
     * Filter which KafkaEvent to delete.
     */
    where: KafkaEventWhereUniqueInput
  }

  /**
   * KafkaEvent deleteMany
   */
  export type KafkaEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KafkaEvents to delete
     */
    where?: KafkaEventWhereInput
    /**
     * Limit how many KafkaEvents to delete.
     */
    limit?: number
  }

  /**
   * KafkaEvent without action
   */
  export type KafkaEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KafkaEvent
     */
    select?: KafkaEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KafkaEvent
     */
    omit?: KafkaEventOmit<ExtArgs> | null
  }


  /**
   * Model JobLock
   */

  export type AggregateJobLock = {
    _count: JobLockCountAggregateOutputType | null
    _min: JobLockMinAggregateOutputType | null
    _max: JobLockMaxAggregateOutputType | null
  }

  export type JobLockMinAggregateOutputType = {
    name: string | null
    lockedUntil: Date | null
    lockedBy: string | null
  }

  export type JobLockMaxAggregateOutputType = {
    name: string | null
    lockedUntil: Date | null
    lockedBy: string | null
  }

  export type JobLockCountAggregateOutputType = {
    name: number
    lockedUntil: number
    lockedBy: number
    _all: number
  }


  export type JobLockMinAggregateInputType = {
    name?: true
    lockedUntil?: true
    lockedBy?: true
  }

  export type JobLockMaxAggregateInputType = {
    name?: true
    lockedUntil?: true
    lockedBy?: true
  }

  export type JobLockCountAggregateInputType = {
    name?: true
    lockedUntil?: true
    lockedBy?: true
    _all?: true
  }

  export type JobLockAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobLock to aggregate.
     */
    where?: JobLockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobLocks to fetch.
     */
    orderBy?: JobLockOrderByWithRelationInput | JobLockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JobLockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobLocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobLocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned JobLocks
    **/
    _count?: true | JobLockCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JobLockMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JobLockMaxAggregateInputType
  }

  export type GetJobLockAggregateType<T extends JobLockAggregateArgs> = {
        [P in keyof T & keyof AggregateJobLock]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJobLock[P]>
      : GetScalarType<T[P], AggregateJobLock[P]>
  }




  export type JobLockGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JobLockWhereInput
    orderBy?: JobLockOrderByWithAggregationInput | JobLockOrderByWithAggregationInput[]
    by: JobLockScalarFieldEnum[] | JobLockScalarFieldEnum
    having?: JobLockScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JobLockCountAggregateInputType | true
    _min?: JobLockMinAggregateInputType
    _max?: JobLockMaxAggregateInputType
  }

  export type JobLockGroupByOutputType = {
    name: string
    lockedUntil: Date
    lockedBy: string
    _count: JobLockCountAggregateOutputType | null
    _min: JobLockMinAggregateOutputType | null
    _max: JobLockMaxAggregateOutputType | null
  }

  type GetJobLockGroupByPayload<T extends JobLockGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JobLockGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JobLockGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JobLockGroupByOutputType[P]>
            : GetScalarType<T[P], JobLockGroupByOutputType[P]>
        }
      >
    >


  export type JobLockSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    name?: boolean
    lockedUntil?: boolean
    lockedBy?: boolean
  }, ExtArgs["result"]["jobLock"]>

  export type JobLockSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    name?: boolean
    lockedUntil?: boolean
    lockedBy?: boolean
  }, ExtArgs["result"]["jobLock"]>

  export type JobLockSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    name?: boolean
    lockedUntil?: boolean
    lockedBy?: boolean
  }, ExtArgs["result"]["jobLock"]>

  export type JobLockSelectScalar = {
    name?: boolean
    lockedUntil?: boolean
    lockedBy?: boolean
  }

  export type JobLockOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"name" | "lockedUntil" | "lockedBy", ExtArgs["result"]["jobLock"]>

  export type $JobLockPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "JobLock"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      name: string
      lockedUntil: Date
      lockedBy: string
    }, ExtArgs["result"]["jobLock"]>
    composites: {}
  }

  type JobLockGetPayload<S extends boolean | null | undefined | JobLockDefaultArgs> = $Result.GetResult<Prisma.$JobLockPayload, S>

  type JobLockCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JobLockFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JobLockCountAggregateInputType | true
    }

  export interface JobLockDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['JobLock'], meta: { name: 'JobLock' } }
    /**
     * Find zero or one JobLock that matches the filter.
     * @param {JobLockFindUniqueArgs} args - Arguments to find a JobLock
     * @example
     * // Get one JobLock
     * const jobLock = await prisma.jobLock.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JobLockFindUniqueArgs>(args: SelectSubset<T, JobLockFindUniqueArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one JobLock that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JobLockFindUniqueOrThrowArgs} args - Arguments to find a JobLock
     * @example
     * // Get one JobLock
     * const jobLock = await prisma.jobLock.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JobLockFindUniqueOrThrowArgs>(args: SelectSubset<T, JobLockFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobLock that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockFindFirstArgs} args - Arguments to find a JobLock
     * @example
     * // Get one JobLock
     * const jobLock = await prisma.jobLock.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JobLockFindFirstArgs>(args?: SelectSubset<T, JobLockFindFirstArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JobLock that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockFindFirstOrThrowArgs} args - Arguments to find a JobLock
     * @example
     * // Get one JobLock
     * const jobLock = await prisma.jobLock.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JobLockFindFirstOrThrowArgs>(args?: SelectSubset<T, JobLockFindFirstOrThrowArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more JobLocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all JobLocks
     * const jobLocks = await prisma.jobLock.findMany()
     * 
     * // Get first 10 JobLocks
     * const jobLocks = await prisma.jobLock.findMany({ take: 10 })
     * 
     * // Only select the `name`
     * const jobLockWithNameOnly = await prisma.jobLock.findMany({ select: { name: true } })
     * 
     */
    findMany<T extends JobLockFindManyArgs>(args?: SelectSubset<T, JobLockFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a JobLock.
     * @param {JobLockCreateArgs} args - Arguments to create a JobLock.
     * @example
     * // Create one JobLock
     * const JobLock = await prisma.jobLock.create({
     *   data: {
     *     // ... data to create a JobLock
     *   }
     * })
     * 
     */
    create<T extends JobLockCreateArgs>(args: SelectSubset<T, JobLockCreateArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many JobLocks.
     * @param {JobLockCreateManyArgs} args - Arguments to create many JobLocks.
     * @example
     * // Create many JobLocks
     * const jobLock = await prisma.jobLock.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JobLockCreateManyArgs>(args?: SelectSubset<T, JobLockCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many JobLocks and returns the data saved in the database.
     * @param {JobLockCreateManyAndReturnArgs} args - Arguments to create many JobLocks.
     * @example
     * // Create many JobLocks
     * const jobLock = await prisma.jobLock.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many JobLocks and only return the `name`
     * const jobLockWithNameOnly = await prisma.jobLock.createManyAndReturn({
     *   select: { name: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JobLockCreateManyAndReturnArgs>(args?: SelectSubset<T, JobLockCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a JobLock.
     * @param {JobLockDeleteArgs} args - Arguments to delete one JobLock.
     * @example
     * // Delete one JobLock
     * const JobLock = await prisma.jobLock.delete({
     *   where: {
     *     // ... filter to delete one JobLock
     *   }
     * })
     * 
     */
    delete<T extends JobLockDeleteArgs>(args: SelectSubset<T, JobLockDeleteArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one JobLock.
     * @param {JobLockUpdateArgs} args - Arguments to update one JobLock.
     * @example
     * // Update one JobLock
     * const jobLock = await prisma.jobLock.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JobLockUpdateArgs>(args: SelectSubset<T, JobLockUpdateArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more JobLocks.
     * @param {JobLockDeleteManyArgs} args - Arguments to filter JobLocks to delete.
     * @example
     * // Delete a few JobLocks
     * const { count } = await prisma.jobLock.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JobLockDeleteManyArgs>(args?: SelectSubset<T, JobLockDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobLocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many JobLocks
     * const jobLock = await prisma.jobLock.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JobLockUpdateManyArgs>(args: SelectSubset<T, JobLockUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JobLocks and returns the data updated in the database.
     * @param {JobLockUpdateManyAndReturnArgs} args - Arguments to update many JobLocks.
     * @example
     * // Update many JobLocks
     * const jobLock = await prisma.jobLock.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more JobLocks and only return the `name`
     * const jobLockWithNameOnly = await prisma.jobLock.updateManyAndReturn({
     *   select: { name: true },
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
    updateManyAndReturn<T extends JobLockUpdateManyAndReturnArgs>(args: SelectSubset<T, JobLockUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one JobLock.
     * @param {JobLockUpsertArgs} args - Arguments to update or create a JobLock.
     * @example
     * // Update or create a JobLock
     * const jobLock = await prisma.jobLock.upsert({
     *   create: {
     *     // ... data to create a JobLock
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the JobLock we want to update
     *   }
     * })
     */
    upsert<T extends JobLockUpsertArgs>(args: SelectSubset<T, JobLockUpsertArgs<ExtArgs>>): Prisma__JobLockClient<$Result.GetResult<Prisma.$JobLockPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of JobLocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockCountArgs} args - Arguments to filter JobLocks to count.
     * @example
     * // Count the number of JobLocks
     * const count = await prisma.jobLock.count({
     *   where: {
     *     // ... the filter for the JobLocks we want to count
     *   }
     * })
    **/
    count<T extends JobLockCountArgs>(
      args?: Subset<T, JobLockCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JobLockCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a JobLock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends JobLockAggregateArgs>(args: Subset<T, JobLockAggregateArgs>): Prisma.PrismaPromise<GetJobLockAggregateType<T>>

    /**
     * Group by JobLock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JobLockGroupByArgs} args - Group by arguments.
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
      T extends JobLockGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JobLockGroupByArgs['orderBy'] }
        : { orderBy?: JobLockGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, JobLockGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJobLockGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the JobLock model
   */
  readonly fields: JobLockFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for JobLock.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JobLockClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the JobLock model
   */
  interface JobLockFieldRefs {
    readonly name: FieldRef<"JobLock", 'String'>
    readonly lockedUntil: FieldRef<"JobLock", 'DateTime'>
    readonly lockedBy: FieldRef<"JobLock", 'String'>
  }
    

  // Custom InputTypes
  /**
   * JobLock findUnique
   */
  export type JobLockFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * Filter, which JobLock to fetch.
     */
    where: JobLockWhereUniqueInput
  }

  /**
   * JobLock findUniqueOrThrow
   */
  export type JobLockFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * Filter, which JobLock to fetch.
     */
    where: JobLockWhereUniqueInput
  }

  /**
   * JobLock findFirst
   */
  export type JobLockFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * Filter, which JobLock to fetch.
     */
    where?: JobLockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobLocks to fetch.
     */
    orderBy?: JobLockOrderByWithRelationInput | JobLockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobLocks.
     */
    cursor?: JobLockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobLocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobLocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobLocks.
     */
    distinct?: JobLockScalarFieldEnum | JobLockScalarFieldEnum[]
  }

  /**
   * JobLock findFirstOrThrow
   */
  export type JobLockFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * Filter, which JobLock to fetch.
     */
    where?: JobLockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobLocks to fetch.
     */
    orderBy?: JobLockOrderByWithRelationInput | JobLockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JobLocks.
     */
    cursor?: JobLockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobLocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobLocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobLocks.
     */
    distinct?: JobLockScalarFieldEnum | JobLockScalarFieldEnum[]
  }

  /**
   * JobLock findMany
   */
  export type JobLockFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * Filter, which JobLocks to fetch.
     */
    where?: JobLockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JobLocks to fetch.
     */
    orderBy?: JobLockOrderByWithRelationInput | JobLockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing JobLocks.
     */
    cursor?: JobLockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JobLocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JobLocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JobLocks.
     */
    distinct?: JobLockScalarFieldEnum | JobLockScalarFieldEnum[]
  }

  /**
   * JobLock create
   */
  export type JobLockCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * The data needed to create a JobLock.
     */
    data: XOR<JobLockCreateInput, JobLockUncheckedCreateInput>
  }

  /**
   * JobLock createMany
   */
  export type JobLockCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many JobLocks.
     */
    data: JobLockCreateManyInput | JobLockCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobLock createManyAndReturn
   */
  export type JobLockCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * The data used to create many JobLocks.
     */
    data: JobLockCreateManyInput | JobLockCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JobLock update
   */
  export type JobLockUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * The data needed to update a JobLock.
     */
    data: XOR<JobLockUpdateInput, JobLockUncheckedUpdateInput>
    /**
     * Choose, which JobLock to update.
     */
    where: JobLockWhereUniqueInput
  }

  /**
   * JobLock updateMany
   */
  export type JobLockUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update JobLocks.
     */
    data: XOR<JobLockUpdateManyMutationInput, JobLockUncheckedUpdateManyInput>
    /**
     * Filter which JobLocks to update
     */
    where?: JobLockWhereInput
    /**
     * Limit how many JobLocks to update.
     */
    limit?: number
  }

  /**
   * JobLock updateManyAndReturn
   */
  export type JobLockUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * The data used to update JobLocks.
     */
    data: XOR<JobLockUpdateManyMutationInput, JobLockUncheckedUpdateManyInput>
    /**
     * Filter which JobLocks to update
     */
    where?: JobLockWhereInput
    /**
     * Limit how many JobLocks to update.
     */
    limit?: number
  }

  /**
   * JobLock upsert
   */
  export type JobLockUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * The filter to search for the JobLock to update in case it exists.
     */
    where: JobLockWhereUniqueInput
    /**
     * In case the JobLock found by the `where` argument doesn't exist, create a new JobLock with this data.
     */
    create: XOR<JobLockCreateInput, JobLockUncheckedCreateInput>
    /**
     * In case the JobLock was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JobLockUpdateInput, JobLockUncheckedUpdateInput>
  }

  /**
   * JobLock delete
   */
  export type JobLockDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
    /**
     * Filter which JobLock to delete.
     */
    where: JobLockWhereUniqueInput
  }

  /**
   * JobLock deleteMany
   */
  export type JobLockDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JobLocks to delete
     */
    where?: JobLockWhereInput
    /**
     * Limit how many JobLocks to delete.
     */
    limit?: number
  }

  /**
   * JobLock without action
   */
  export type JobLockDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JobLock
     */
    select?: JobLockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JobLock
     */
    omit?: JobLockOmit<ExtArgs> | null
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


  export const PlanScalarFieldEnum: {
    id: 'id',
    tier: 'tier',
    name: 'name',
    priceCents: 'priceCents',
    messageLimit: 'messageLimit',
    durationDays: 'durationDays',
    paddlePriceId: 'paddlePriceId',
    createdAt: 'createdAt'
  };

  export type PlanScalarFieldEnum = (typeof PlanScalarFieldEnum)[keyof typeof PlanScalarFieldEnum]


  export const PaddleWebhookEventScalarFieldEnum: {
    id: 'id',
    eventType: 'eventType',
    processedAt: 'processedAt'
  };

  export type PaddleWebhookEventScalarFieldEnum = (typeof PaddleWebhookEventScalarFieldEnum)[keyof typeof PaddleWebhookEventScalarFieldEnum]


  export const SubscriptionScalarFieldEnum: {
    id: 'id',
    businessId: 'businessId',
    planId: 'planId',
    status: 'status',
    autoRenew: 'autoRenew',
    currentPeriodStart: 'currentPeriodStart',
    currentPeriodEnd: 'currentPeriodEnd',
    paymentProvider: 'paymentProvider',
    externalReference: 'externalReference',
    expiredNotifiedAt: 'expiredNotifiedAt',
    expiryReminderSentFor: 'expiryReminderSentFor',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SubscriptionScalarFieldEnum = (typeof SubscriptionScalarFieldEnum)[keyof typeof SubscriptionScalarFieldEnum]


  export const UsageCounterScalarFieldEnum: {
    id: 'id',
    businessId: 'businessId',
    periodStart: 'periodStart',
    periodEnd: 'periodEnd',
    messageCount: 'messageCount',
    limitNotifiedAt: 'limitNotifiedAt'
  };

  export type UsageCounterScalarFieldEnum = (typeof UsageCounterScalarFieldEnum)[keyof typeof UsageCounterScalarFieldEnum]


  export const UsageTopupScalarFieldEnum: {
    id: 'id',
    businessId: 'businessId',
    periodStart: 'periodStart',
    extraMessages: 'extraMessages',
    paddleTransactionId: 'paddleTransactionId',
    createdAt: 'createdAt'
  };

  export type UsageTopupScalarFieldEnum = (typeof UsageTopupScalarFieldEnum)[keyof typeof UsageTopupScalarFieldEnum]


  export const KafkaEventScalarFieldEnum: {
    id: 'id',
    eventType: 'eventType',
    aggregateId: 'aggregateId',
    payload: 'payload',
    status: 'status',
    retryCount: 'retryCount',
    createdAt: 'createdAt',
    processingStartedAt: 'processingStartedAt',
    publishedAt: 'publishedAt'
  };

  export type KafkaEventScalarFieldEnum = (typeof KafkaEventScalarFieldEnum)[keyof typeof KafkaEventScalarFieldEnum]


  export const JobLockScalarFieldEnum: {
    name: 'name',
    lockedUntil: 'lockedUntil',
    lockedBy: 'lockedBy'
  };

  export type JobLockScalarFieldEnum = (typeof JobLockScalarFieldEnum)[keyof typeof JobLockScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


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
   * Reference to a field of type 'PlanTier'
   */
  export type EnumPlanTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PlanTier'>
    


  /**
   * Reference to a field of type 'PlanTier[]'
   */
  export type ListEnumPlanTierFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PlanTier[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus'
   */
  export type EnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus[]'
   */
  export type ListEnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'OutboxStatus'
   */
  export type EnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus'>
    


  /**
   * Reference to a field of type 'OutboxStatus[]'
   */
  export type ListEnumOutboxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OutboxStatus[]'>
    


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


  export type PlanWhereInput = {
    AND?: PlanWhereInput | PlanWhereInput[]
    OR?: PlanWhereInput[]
    NOT?: PlanWhereInput | PlanWhereInput[]
    id?: StringFilter<"Plan"> | string
    tier?: EnumPlanTierFilter<"Plan"> | $Enums.PlanTier
    name?: StringFilter<"Plan"> | string
    priceCents?: IntFilter<"Plan"> | number
    messageLimit?: IntNullableFilter<"Plan"> | number | null
    durationDays?: IntFilter<"Plan"> | number
    paddlePriceId?: StringNullableFilter<"Plan"> | string | null
    createdAt?: DateTimeFilter<"Plan"> | Date | string
    subscriptions?: SubscriptionListRelationFilter
  }

  export type PlanOrderByWithRelationInput = {
    id?: SortOrder
    tier?: SortOrder
    name?: SortOrder
    priceCents?: SortOrder
    messageLimit?: SortOrderInput | SortOrder
    durationDays?: SortOrder
    paddlePriceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    subscriptions?: SubscriptionOrderByRelationAggregateInput
  }

  export type PlanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tier?: $Enums.PlanTier
    paddlePriceId?: string
    AND?: PlanWhereInput | PlanWhereInput[]
    OR?: PlanWhereInput[]
    NOT?: PlanWhereInput | PlanWhereInput[]
    name?: StringFilter<"Plan"> | string
    priceCents?: IntFilter<"Plan"> | number
    messageLimit?: IntNullableFilter<"Plan"> | number | null
    durationDays?: IntFilter<"Plan"> | number
    createdAt?: DateTimeFilter<"Plan"> | Date | string
    subscriptions?: SubscriptionListRelationFilter
  }, "id" | "tier" | "paddlePriceId">

  export type PlanOrderByWithAggregationInput = {
    id?: SortOrder
    tier?: SortOrder
    name?: SortOrder
    priceCents?: SortOrder
    messageLimit?: SortOrderInput | SortOrder
    durationDays?: SortOrder
    paddlePriceId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PlanCountOrderByAggregateInput
    _avg?: PlanAvgOrderByAggregateInput
    _max?: PlanMaxOrderByAggregateInput
    _min?: PlanMinOrderByAggregateInput
    _sum?: PlanSumOrderByAggregateInput
  }

  export type PlanScalarWhereWithAggregatesInput = {
    AND?: PlanScalarWhereWithAggregatesInput | PlanScalarWhereWithAggregatesInput[]
    OR?: PlanScalarWhereWithAggregatesInput[]
    NOT?: PlanScalarWhereWithAggregatesInput | PlanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Plan"> | string
    tier?: EnumPlanTierWithAggregatesFilter<"Plan"> | $Enums.PlanTier
    name?: StringWithAggregatesFilter<"Plan"> | string
    priceCents?: IntWithAggregatesFilter<"Plan"> | number
    messageLimit?: IntNullableWithAggregatesFilter<"Plan"> | number | null
    durationDays?: IntWithAggregatesFilter<"Plan"> | number
    paddlePriceId?: StringNullableWithAggregatesFilter<"Plan"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Plan"> | Date | string
  }

  export type PaddleWebhookEventWhereInput = {
    AND?: PaddleWebhookEventWhereInput | PaddleWebhookEventWhereInput[]
    OR?: PaddleWebhookEventWhereInput[]
    NOT?: PaddleWebhookEventWhereInput | PaddleWebhookEventWhereInput[]
    id?: StringFilter<"PaddleWebhookEvent"> | string
    eventType?: StringFilter<"PaddleWebhookEvent"> | string
    processedAt?: DateTimeFilter<"PaddleWebhookEvent"> | Date | string
  }

  export type PaddleWebhookEventOrderByWithRelationInput = {
    id?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
  }

  export type PaddleWebhookEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaddleWebhookEventWhereInput | PaddleWebhookEventWhereInput[]
    OR?: PaddleWebhookEventWhereInput[]
    NOT?: PaddleWebhookEventWhereInput | PaddleWebhookEventWhereInput[]
    eventType?: StringFilter<"PaddleWebhookEvent"> | string
    processedAt?: DateTimeFilter<"PaddleWebhookEvent"> | Date | string
  }, "id">

  export type PaddleWebhookEventOrderByWithAggregationInput = {
    id?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
    _count?: PaddleWebhookEventCountOrderByAggregateInput
    _max?: PaddleWebhookEventMaxOrderByAggregateInput
    _min?: PaddleWebhookEventMinOrderByAggregateInput
  }

  export type PaddleWebhookEventScalarWhereWithAggregatesInput = {
    AND?: PaddleWebhookEventScalarWhereWithAggregatesInput | PaddleWebhookEventScalarWhereWithAggregatesInput[]
    OR?: PaddleWebhookEventScalarWhereWithAggregatesInput[]
    NOT?: PaddleWebhookEventScalarWhereWithAggregatesInput | PaddleWebhookEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PaddleWebhookEvent"> | string
    eventType?: StringWithAggregatesFilter<"PaddleWebhookEvent"> | string
    processedAt?: DateTimeWithAggregatesFilter<"PaddleWebhookEvent"> | Date | string
  }

  export type SubscriptionWhereInput = {
    AND?: SubscriptionWhereInput | SubscriptionWhereInput[]
    OR?: SubscriptionWhereInput[]
    NOT?: SubscriptionWhereInput | SubscriptionWhereInput[]
    id?: StringFilter<"Subscription"> | string
    businessId?: StringFilter<"Subscription"> | string
    planId?: StringFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    autoRenew?: BoolFilter<"Subscription"> | boolean
    currentPeriodStart?: DateTimeFilter<"Subscription"> | Date | string
    currentPeriodEnd?: DateTimeFilter<"Subscription"> | Date | string
    paymentProvider?: StringNullableFilter<"Subscription"> | string | null
    externalReference?: StringNullableFilter<"Subscription"> | string | null
    expiredNotifiedAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    expiryReminderSentFor?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
    plan?: XOR<PlanScalarRelationFilter, PlanWhereInput>
  }

  export type SubscriptionOrderByWithRelationInput = {
    id?: SortOrder
    businessId?: SortOrder
    planId?: SortOrder
    status?: SortOrder
    autoRenew?: SortOrder
    currentPeriodStart?: SortOrder
    currentPeriodEnd?: SortOrder
    paymentProvider?: SortOrderInput | SortOrder
    externalReference?: SortOrderInput | SortOrder
    expiredNotifiedAt?: SortOrderInput | SortOrder
    expiryReminderSentFor?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    plan?: PlanOrderByWithRelationInput
  }

  export type SubscriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    businessId?: string
    AND?: SubscriptionWhereInput | SubscriptionWhereInput[]
    OR?: SubscriptionWhereInput[]
    NOT?: SubscriptionWhereInput | SubscriptionWhereInput[]
    planId?: StringFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    autoRenew?: BoolFilter<"Subscription"> | boolean
    currentPeriodStart?: DateTimeFilter<"Subscription"> | Date | string
    currentPeriodEnd?: DateTimeFilter<"Subscription"> | Date | string
    paymentProvider?: StringNullableFilter<"Subscription"> | string | null
    externalReference?: StringNullableFilter<"Subscription"> | string | null
    expiredNotifiedAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    expiryReminderSentFor?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
    plan?: XOR<PlanScalarRelationFilter, PlanWhereInput>
  }, "id" | "businessId">

  export type SubscriptionOrderByWithAggregationInput = {
    id?: SortOrder
    businessId?: SortOrder
    planId?: SortOrder
    status?: SortOrder
    autoRenew?: SortOrder
    currentPeriodStart?: SortOrder
    currentPeriodEnd?: SortOrder
    paymentProvider?: SortOrderInput | SortOrder
    externalReference?: SortOrderInput | SortOrder
    expiredNotifiedAt?: SortOrderInput | SortOrder
    expiryReminderSentFor?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SubscriptionCountOrderByAggregateInput
    _max?: SubscriptionMaxOrderByAggregateInput
    _min?: SubscriptionMinOrderByAggregateInput
  }

  export type SubscriptionScalarWhereWithAggregatesInput = {
    AND?: SubscriptionScalarWhereWithAggregatesInput | SubscriptionScalarWhereWithAggregatesInput[]
    OR?: SubscriptionScalarWhereWithAggregatesInput[]
    NOT?: SubscriptionScalarWhereWithAggregatesInput | SubscriptionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Subscription"> | string
    businessId?: StringWithAggregatesFilter<"Subscription"> | string
    planId?: StringWithAggregatesFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusWithAggregatesFilter<"Subscription"> | $Enums.SubscriptionStatus
    autoRenew?: BoolWithAggregatesFilter<"Subscription"> | boolean
    currentPeriodStart?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    currentPeriodEnd?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    paymentProvider?: StringNullableWithAggregatesFilter<"Subscription"> | string | null
    externalReference?: StringNullableWithAggregatesFilter<"Subscription"> | string | null
    expiredNotifiedAt?: DateTimeNullableWithAggregatesFilter<"Subscription"> | Date | string | null
    expiryReminderSentFor?: DateTimeNullableWithAggregatesFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
  }

  export type UsageCounterWhereInput = {
    AND?: UsageCounterWhereInput | UsageCounterWhereInput[]
    OR?: UsageCounterWhereInput[]
    NOT?: UsageCounterWhereInput | UsageCounterWhereInput[]
    id?: StringFilter<"UsageCounter"> | string
    businessId?: StringFilter<"UsageCounter"> | string
    periodStart?: DateTimeFilter<"UsageCounter"> | Date | string
    periodEnd?: DateTimeFilter<"UsageCounter"> | Date | string
    messageCount?: IntFilter<"UsageCounter"> | number
    limitNotifiedAt?: DateTimeNullableFilter<"UsageCounter"> | Date | string | null
  }

  export type UsageCounterOrderByWithRelationInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    periodEnd?: SortOrder
    messageCount?: SortOrder
    limitNotifiedAt?: SortOrderInput | SortOrder
  }

  export type UsageCounterWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    businessId_periodStart?: UsageCounterBusinessIdPeriodStartCompoundUniqueInput
    AND?: UsageCounterWhereInput | UsageCounterWhereInput[]
    OR?: UsageCounterWhereInput[]
    NOT?: UsageCounterWhereInput | UsageCounterWhereInput[]
    businessId?: StringFilter<"UsageCounter"> | string
    periodStart?: DateTimeFilter<"UsageCounter"> | Date | string
    periodEnd?: DateTimeFilter<"UsageCounter"> | Date | string
    messageCount?: IntFilter<"UsageCounter"> | number
    limitNotifiedAt?: DateTimeNullableFilter<"UsageCounter"> | Date | string | null
  }, "id" | "businessId_periodStart">

  export type UsageCounterOrderByWithAggregationInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    periodEnd?: SortOrder
    messageCount?: SortOrder
    limitNotifiedAt?: SortOrderInput | SortOrder
    _count?: UsageCounterCountOrderByAggregateInput
    _avg?: UsageCounterAvgOrderByAggregateInput
    _max?: UsageCounterMaxOrderByAggregateInput
    _min?: UsageCounterMinOrderByAggregateInput
    _sum?: UsageCounterSumOrderByAggregateInput
  }

  export type UsageCounterScalarWhereWithAggregatesInput = {
    AND?: UsageCounterScalarWhereWithAggregatesInput | UsageCounterScalarWhereWithAggregatesInput[]
    OR?: UsageCounterScalarWhereWithAggregatesInput[]
    NOT?: UsageCounterScalarWhereWithAggregatesInput | UsageCounterScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"UsageCounter"> | string
    businessId?: StringWithAggregatesFilter<"UsageCounter"> | string
    periodStart?: DateTimeWithAggregatesFilter<"UsageCounter"> | Date | string
    periodEnd?: DateTimeWithAggregatesFilter<"UsageCounter"> | Date | string
    messageCount?: IntWithAggregatesFilter<"UsageCounter"> | number
    limitNotifiedAt?: DateTimeNullableWithAggregatesFilter<"UsageCounter"> | Date | string | null
  }

  export type UsageTopupWhereInput = {
    AND?: UsageTopupWhereInput | UsageTopupWhereInput[]
    OR?: UsageTopupWhereInput[]
    NOT?: UsageTopupWhereInput | UsageTopupWhereInput[]
    id?: StringFilter<"UsageTopup"> | string
    businessId?: StringFilter<"UsageTopup"> | string
    periodStart?: DateTimeFilter<"UsageTopup"> | Date | string
    extraMessages?: IntFilter<"UsageTopup"> | number
    paddleTransactionId?: StringFilter<"UsageTopup"> | string
    createdAt?: DateTimeFilter<"UsageTopup"> | Date | string
  }

  export type UsageTopupOrderByWithRelationInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    extraMessages?: SortOrder
    paddleTransactionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsageTopupWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    paddleTransactionId?: string
    AND?: UsageTopupWhereInput | UsageTopupWhereInput[]
    OR?: UsageTopupWhereInput[]
    NOT?: UsageTopupWhereInput | UsageTopupWhereInput[]
    businessId?: StringFilter<"UsageTopup"> | string
    periodStart?: DateTimeFilter<"UsageTopup"> | Date | string
    extraMessages?: IntFilter<"UsageTopup"> | number
    createdAt?: DateTimeFilter<"UsageTopup"> | Date | string
  }, "id" | "paddleTransactionId">

  export type UsageTopupOrderByWithAggregationInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    extraMessages?: SortOrder
    paddleTransactionId?: SortOrder
    createdAt?: SortOrder
    _count?: UsageTopupCountOrderByAggregateInput
    _avg?: UsageTopupAvgOrderByAggregateInput
    _max?: UsageTopupMaxOrderByAggregateInput
    _min?: UsageTopupMinOrderByAggregateInput
    _sum?: UsageTopupSumOrderByAggregateInput
  }

  export type UsageTopupScalarWhereWithAggregatesInput = {
    AND?: UsageTopupScalarWhereWithAggregatesInput | UsageTopupScalarWhereWithAggregatesInput[]
    OR?: UsageTopupScalarWhereWithAggregatesInput[]
    NOT?: UsageTopupScalarWhereWithAggregatesInput | UsageTopupScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"UsageTopup"> | string
    businessId?: StringWithAggregatesFilter<"UsageTopup"> | string
    periodStart?: DateTimeWithAggregatesFilter<"UsageTopup"> | Date | string
    extraMessages?: IntWithAggregatesFilter<"UsageTopup"> | number
    paddleTransactionId?: StringWithAggregatesFilter<"UsageTopup"> | string
    createdAt?: DateTimeWithAggregatesFilter<"UsageTopup"> | Date | string
  }

  export type KafkaEventWhereInput = {
    AND?: KafkaEventWhereInput | KafkaEventWhereInput[]
    OR?: KafkaEventWhereInput[]
    NOT?: KafkaEventWhereInput | KafkaEventWhereInput[]
    id?: StringFilter<"KafkaEvent"> | string
    eventType?: StringFilter<"KafkaEvent"> | string
    aggregateId?: StringFilter<"KafkaEvent"> | string
    payload?: JsonFilter<"KafkaEvent">
    status?: EnumOutboxStatusFilter<"KafkaEvent"> | $Enums.OutboxStatus
    retryCount?: IntFilter<"KafkaEvent"> | number
    createdAt?: DateTimeFilter<"KafkaEvent"> | Date | string
    processingStartedAt?: DateTimeNullableFilter<"KafkaEvent"> | Date | string | null
    publishedAt?: DateTimeNullableFilter<"KafkaEvent"> | Date | string | null
  }

  export type KafkaEventOrderByWithRelationInput = {
    id?: SortOrder
    eventType?: SortOrder
    aggregateId?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    retryCount?: SortOrder
    createdAt?: SortOrder
    processingStartedAt?: SortOrderInput | SortOrder
    publishedAt?: SortOrderInput | SortOrder
  }

  export type KafkaEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: KafkaEventWhereInput | KafkaEventWhereInput[]
    OR?: KafkaEventWhereInput[]
    NOT?: KafkaEventWhereInput | KafkaEventWhereInput[]
    eventType?: StringFilter<"KafkaEvent"> | string
    aggregateId?: StringFilter<"KafkaEvent"> | string
    payload?: JsonFilter<"KafkaEvent">
    status?: EnumOutboxStatusFilter<"KafkaEvent"> | $Enums.OutboxStatus
    retryCount?: IntFilter<"KafkaEvent"> | number
    createdAt?: DateTimeFilter<"KafkaEvent"> | Date | string
    processingStartedAt?: DateTimeNullableFilter<"KafkaEvent"> | Date | string | null
    publishedAt?: DateTimeNullableFilter<"KafkaEvent"> | Date | string | null
  }, "id">

  export type KafkaEventOrderByWithAggregationInput = {
    id?: SortOrder
    eventType?: SortOrder
    aggregateId?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    retryCount?: SortOrder
    createdAt?: SortOrder
    processingStartedAt?: SortOrderInput | SortOrder
    publishedAt?: SortOrderInput | SortOrder
    _count?: KafkaEventCountOrderByAggregateInput
    _avg?: KafkaEventAvgOrderByAggregateInput
    _max?: KafkaEventMaxOrderByAggregateInput
    _min?: KafkaEventMinOrderByAggregateInput
    _sum?: KafkaEventSumOrderByAggregateInput
  }

  export type KafkaEventScalarWhereWithAggregatesInput = {
    AND?: KafkaEventScalarWhereWithAggregatesInput | KafkaEventScalarWhereWithAggregatesInput[]
    OR?: KafkaEventScalarWhereWithAggregatesInput[]
    NOT?: KafkaEventScalarWhereWithAggregatesInput | KafkaEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"KafkaEvent"> | string
    eventType?: StringWithAggregatesFilter<"KafkaEvent"> | string
    aggregateId?: StringWithAggregatesFilter<"KafkaEvent"> | string
    payload?: JsonWithAggregatesFilter<"KafkaEvent">
    status?: EnumOutboxStatusWithAggregatesFilter<"KafkaEvent"> | $Enums.OutboxStatus
    retryCount?: IntWithAggregatesFilter<"KafkaEvent"> | number
    createdAt?: DateTimeWithAggregatesFilter<"KafkaEvent"> | Date | string
    processingStartedAt?: DateTimeNullableWithAggregatesFilter<"KafkaEvent"> | Date | string | null
    publishedAt?: DateTimeNullableWithAggregatesFilter<"KafkaEvent"> | Date | string | null
  }

  export type JobLockWhereInput = {
    AND?: JobLockWhereInput | JobLockWhereInput[]
    OR?: JobLockWhereInput[]
    NOT?: JobLockWhereInput | JobLockWhereInput[]
    name?: StringFilter<"JobLock"> | string
    lockedUntil?: DateTimeFilter<"JobLock"> | Date | string
    lockedBy?: StringFilter<"JobLock"> | string
  }

  export type JobLockOrderByWithRelationInput = {
    name?: SortOrder
    lockedUntil?: SortOrder
    lockedBy?: SortOrder
  }

  export type JobLockWhereUniqueInput = Prisma.AtLeast<{
    name?: string
    AND?: JobLockWhereInput | JobLockWhereInput[]
    OR?: JobLockWhereInput[]
    NOT?: JobLockWhereInput | JobLockWhereInput[]
    lockedUntil?: DateTimeFilter<"JobLock"> | Date | string
    lockedBy?: StringFilter<"JobLock"> | string
  }, "name">

  export type JobLockOrderByWithAggregationInput = {
    name?: SortOrder
    lockedUntil?: SortOrder
    lockedBy?: SortOrder
    _count?: JobLockCountOrderByAggregateInput
    _max?: JobLockMaxOrderByAggregateInput
    _min?: JobLockMinOrderByAggregateInput
  }

  export type JobLockScalarWhereWithAggregatesInput = {
    AND?: JobLockScalarWhereWithAggregatesInput | JobLockScalarWhereWithAggregatesInput[]
    OR?: JobLockScalarWhereWithAggregatesInput[]
    NOT?: JobLockScalarWhereWithAggregatesInput | JobLockScalarWhereWithAggregatesInput[]
    name?: StringWithAggregatesFilter<"JobLock"> | string
    lockedUntil?: DateTimeWithAggregatesFilter<"JobLock"> | Date | string
    lockedBy?: StringWithAggregatesFilter<"JobLock"> | string
  }

  export type PlanCreateInput = {
    id?: string
    tier: $Enums.PlanTier
    name: string
    priceCents: number
    messageLimit?: number | null
    durationDays: number
    paddlePriceId?: string | null
    createdAt?: Date | string
    subscriptions?: SubscriptionCreateNestedManyWithoutPlanInput
  }

  export type PlanUncheckedCreateInput = {
    id?: string
    tier: $Enums.PlanTier
    name: string
    priceCents: number
    messageLimit?: number | null
    durationDays: number
    paddlePriceId?: string | null
    createdAt?: Date | string
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutPlanInput
  }

  export type PlanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier
    name?: StringFieldUpdateOperationsInput | string
    priceCents?: IntFieldUpdateOperationsInput | number
    messageLimit?: NullableIntFieldUpdateOperationsInput | number | null
    durationDays?: IntFieldUpdateOperationsInput | number
    paddlePriceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier
    name?: StringFieldUpdateOperationsInput | string
    priceCents?: IntFieldUpdateOperationsInput | number
    messageLimit?: NullableIntFieldUpdateOperationsInput | number | null
    durationDays?: IntFieldUpdateOperationsInput | number
    paddlePriceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutPlanNestedInput
  }

  export type PlanCreateManyInput = {
    id?: string
    tier: $Enums.PlanTier
    name: string
    priceCents: number
    messageLimit?: number | null
    durationDays: number
    paddlePriceId?: string | null
    createdAt?: Date | string
  }

  export type PlanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier
    name?: StringFieldUpdateOperationsInput | string
    priceCents?: IntFieldUpdateOperationsInput | number
    messageLimit?: NullableIntFieldUpdateOperationsInput | number | null
    durationDays?: IntFieldUpdateOperationsInput | number
    paddlePriceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier
    name?: StringFieldUpdateOperationsInput | string
    priceCents?: IntFieldUpdateOperationsInput | number
    messageLimit?: NullableIntFieldUpdateOperationsInput | number | null
    durationDays?: IntFieldUpdateOperationsInput | number
    paddlePriceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaddleWebhookEventCreateInput = {
    id: string
    eventType: string
    processedAt?: Date | string
  }

  export type PaddleWebhookEventUncheckedCreateInput = {
    id: string
    eventType: string
    processedAt?: Date | string
  }

  export type PaddleWebhookEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaddleWebhookEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaddleWebhookEventCreateManyInput = {
    id: string
    eventType: string
    processedAt?: Date | string
  }

  export type PaddleWebhookEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaddleWebhookEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    processedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateInput = {
    id?: string
    businessId: string
    status?: $Enums.SubscriptionStatus
    autoRenew?: boolean
    currentPeriodStart: Date | string
    currentPeriodEnd: Date | string
    paymentProvider?: string | null
    externalReference?: string | null
    expiredNotifiedAt?: Date | string | null
    expiryReminderSentFor?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    plan: PlanCreateNestedOneWithoutSubscriptionsInput
  }

  export type SubscriptionUncheckedCreateInput = {
    id?: string
    businessId: string
    planId: string
    status?: $Enums.SubscriptionStatus
    autoRenew?: boolean
    currentPeriodStart: Date | string
    currentPeriodEnd: Date | string
    paymentProvider?: string | null
    externalReference?: string | null
    expiredNotifiedAt?: Date | string | null
    expiryReminderSentFor?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plan?: PlanUpdateOneRequiredWithoutSubscriptionsNestedInput
  }

  export type SubscriptionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateManyInput = {
    id?: string
    businessId: string
    planId: string
    status?: $Enums.SubscriptionStatus
    autoRenew?: boolean
    currentPeriodStart: Date | string
    currentPeriodEnd: Date | string
    paymentProvider?: string | null
    externalReference?: string | null
    expiredNotifiedAt?: Date | string | null
    expiryReminderSentFor?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsageCounterCreateInput = {
    id?: string
    businessId: string
    periodStart: Date | string
    periodEnd: Date | string
    messageCount?: number
    limitNotifiedAt?: Date | string | null
  }

  export type UsageCounterUncheckedCreateInput = {
    id?: string
    businessId: string
    periodStart: Date | string
    periodEnd: Date | string
    messageCount?: number
    limitNotifiedAt?: Date | string | null
  }

  export type UsageCounterUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    periodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
    limitNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UsageCounterUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    periodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
    limitNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UsageCounterCreateManyInput = {
    id?: string
    businessId: string
    periodStart: Date | string
    periodEnd: Date | string
    messageCount?: number
    limitNotifiedAt?: Date | string | null
  }

  export type UsageCounterUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    periodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
    limitNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UsageCounterUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    periodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    messageCount?: IntFieldUpdateOperationsInput | number
    limitNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UsageTopupCreateInput = {
    id?: string
    businessId: string
    periodStart: Date | string
    extraMessages: number
    paddleTransactionId: string
    createdAt?: Date | string
  }

  export type UsageTopupUncheckedCreateInput = {
    id?: string
    businessId: string
    periodStart: Date | string
    extraMessages: number
    paddleTransactionId: string
    createdAt?: Date | string
  }

  export type UsageTopupUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    extraMessages?: IntFieldUpdateOperationsInput | number
    paddleTransactionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsageTopupUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    extraMessages?: IntFieldUpdateOperationsInput | number
    paddleTransactionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsageTopupCreateManyInput = {
    id?: string
    businessId: string
    periodStart: Date | string
    extraMessages: number
    paddleTransactionId: string
    createdAt?: Date | string
  }

  export type UsageTopupUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    extraMessages?: IntFieldUpdateOperationsInput | number
    paddleTransactionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsageTopupUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    periodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    extraMessages?: IntFieldUpdateOperationsInput | number
    paddleTransactionId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KafkaEventCreateInput = {
    id?: string
    eventType: string
    aggregateId: string
    payload: JsonNullValueInput | InputJsonValue
    status?: $Enums.OutboxStatus
    retryCount?: number
    createdAt?: Date | string
    processingStartedAt?: Date | string | null
    publishedAt?: Date | string | null
  }

  export type KafkaEventUncheckedCreateInput = {
    id?: string
    eventType: string
    aggregateId: string
    payload: JsonNullValueInput | InputJsonValue
    status?: $Enums.OutboxStatus
    retryCount?: number
    createdAt?: Date | string
    processingStartedAt?: Date | string | null
    publishedAt?: Date | string | null
  }

  export type KafkaEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    retryCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type KafkaEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    retryCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type KafkaEventCreateManyInput = {
    id?: string
    eventType: string
    aggregateId: string
    payload: JsonNullValueInput | InputJsonValue
    status?: $Enums.OutboxStatus
    retryCount?: number
    createdAt?: Date | string
    processingStartedAt?: Date | string | null
    publishedAt?: Date | string | null
  }

  export type KafkaEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    retryCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type KafkaEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    status?: EnumOutboxStatusFieldUpdateOperationsInput | $Enums.OutboxStatus
    retryCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type JobLockCreateInput = {
    name: string
    lockedUntil: Date | string
    lockedBy: string
  }

  export type JobLockUncheckedCreateInput = {
    name: string
    lockedUntil: Date | string
    lockedBy: string
  }

  export type JobLockUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    lockedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedBy?: StringFieldUpdateOperationsInput | string
  }

  export type JobLockUncheckedUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    lockedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedBy?: StringFieldUpdateOperationsInput | string
  }

  export type JobLockCreateManyInput = {
    name: string
    lockedUntil: Date | string
    lockedBy: string
  }

  export type JobLockUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    lockedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedBy?: StringFieldUpdateOperationsInput | string
  }

  export type JobLockUncheckedUpdateManyInput = {
    name?: StringFieldUpdateOperationsInput | string
    lockedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    lockedBy?: StringFieldUpdateOperationsInput | string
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

  export type EnumPlanTierFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | EnumPlanTierFieldRefInput<$PrismaModel>
    in?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    not?: NestedEnumPlanTierFilter<$PrismaModel> | $Enums.PlanTier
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

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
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

  export type SubscriptionListRelationFilter = {
    every?: SubscriptionWhereInput
    some?: SubscriptionWhereInput
    none?: SubscriptionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SubscriptionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlanCountOrderByAggregateInput = {
    id?: SortOrder
    tier?: SortOrder
    name?: SortOrder
    priceCents?: SortOrder
    messageLimit?: SortOrder
    durationDays?: SortOrder
    paddlePriceId?: SortOrder
    createdAt?: SortOrder
  }

  export type PlanAvgOrderByAggregateInput = {
    priceCents?: SortOrder
    messageLimit?: SortOrder
    durationDays?: SortOrder
  }

  export type PlanMaxOrderByAggregateInput = {
    id?: SortOrder
    tier?: SortOrder
    name?: SortOrder
    priceCents?: SortOrder
    messageLimit?: SortOrder
    durationDays?: SortOrder
    paddlePriceId?: SortOrder
    createdAt?: SortOrder
  }

  export type PlanMinOrderByAggregateInput = {
    id?: SortOrder
    tier?: SortOrder
    name?: SortOrder
    priceCents?: SortOrder
    messageLimit?: SortOrder
    durationDays?: SortOrder
    paddlePriceId?: SortOrder
    createdAt?: SortOrder
  }

  export type PlanSumOrderByAggregateInput = {
    priceCents?: SortOrder
    messageLimit?: SortOrder
    durationDays?: SortOrder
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

  export type EnumPlanTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | EnumPlanTierFieldRefInput<$PrismaModel>
    in?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    not?: NestedEnumPlanTierWithAggregatesFilter<$PrismaModel> | $Enums.PlanTier
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPlanTierFilter<$PrismaModel>
    _max?: NestedEnumPlanTierFilter<$PrismaModel>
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

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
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

  export type PaddleWebhookEventCountOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
  }

  export type PaddleWebhookEventMaxOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
  }

  export type PaddleWebhookEventMinOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    processedAt?: SortOrder
  }

  export type EnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type PlanScalarRelationFilter = {
    is?: PlanWhereInput
    isNot?: PlanWhereInput
  }

  export type SubscriptionCountOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    planId?: SortOrder
    status?: SortOrder
    autoRenew?: SortOrder
    currentPeriodStart?: SortOrder
    currentPeriodEnd?: SortOrder
    paymentProvider?: SortOrder
    externalReference?: SortOrder
    expiredNotifiedAt?: SortOrder
    expiryReminderSentFor?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubscriptionMaxOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    planId?: SortOrder
    status?: SortOrder
    autoRenew?: SortOrder
    currentPeriodStart?: SortOrder
    currentPeriodEnd?: SortOrder
    paymentProvider?: SortOrder
    externalReference?: SortOrder
    expiredNotifiedAt?: SortOrder
    expiryReminderSentFor?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubscriptionMinOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    planId?: SortOrder
    status?: SortOrder
    autoRenew?: SortOrder
    currentPeriodStart?: SortOrder
    currentPeriodEnd?: SortOrder
    paymentProvider?: SortOrder
    externalReference?: SortOrder
    expiredNotifiedAt?: SortOrder
    expiryReminderSentFor?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type UsageCounterBusinessIdPeriodStartCompoundUniqueInput = {
    businessId: string
    periodStart: Date | string
  }

  export type UsageCounterCountOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    periodEnd?: SortOrder
    messageCount?: SortOrder
    limitNotifiedAt?: SortOrder
  }

  export type UsageCounterAvgOrderByAggregateInput = {
    messageCount?: SortOrder
  }

  export type UsageCounterMaxOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    periodEnd?: SortOrder
    messageCount?: SortOrder
    limitNotifiedAt?: SortOrder
  }

  export type UsageCounterMinOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    periodEnd?: SortOrder
    messageCount?: SortOrder
    limitNotifiedAt?: SortOrder
  }

  export type UsageCounterSumOrderByAggregateInput = {
    messageCount?: SortOrder
  }

  export type UsageTopupCountOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    extraMessages?: SortOrder
    paddleTransactionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsageTopupAvgOrderByAggregateInput = {
    extraMessages?: SortOrder
  }

  export type UsageTopupMaxOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    extraMessages?: SortOrder
    paddleTransactionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsageTopupMinOrderByAggregateInput = {
    id?: SortOrder
    businessId?: SortOrder
    periodStart?: SortOrder
    extraMessages?: SortOrder
    paddleTransactionId?: SortOrder
    createdAt?: SortOrder
  }

  export type UsageTopupSumOrderByAggregateInput = {
    extraMessages?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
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

  export type EnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
  }

  export type KafkaEventCountOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    aggregateId?: SortOrder
    payload?: SortOrder
    status?: SortOrder
    retryCount?: SortOrder
    createdAt?: SortOrder
    processingStartedAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type KafkaEventAvgOrderByAggregateInput = {
    retryCount?: SortOrder
  }

  export type KafkaEventMaxOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    aggregateId?: SortOrder
    status?: SortOrder
    retryCount?: SortOrder
    createdAt?: SortOrder
    processingStartedAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type KafkaEventMinOrderByAggregateInput = {
    id?: SortOrder
    eventType?: SortOrder
    aggregateId?: SortOrder
    status?: SortOrder
    retryCount?: SortOrder
    createdAt?: SortOrder
    processingStartedAt?: SortOrder
    publishedAt?: SortOrder
  }

  export type KafkaEventSumOrderByAggregateInput = {
    retryCount?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutboxStatusFilter<$PrismaModel>
    _max?: NestedEnumOutboxStatusFilter<$PrismaModel>
  }

  export type JobLockCountOrderByAggregateInput = {
    name?: SortOrder
    lockedUntil?: SortOrder
    lockedBy?: SortOrder
  }

  export type JobLockMaxOrderByAggregateInput = {
    name?: SortOrder
    lockedUntil?: SortOrder
    lockedBy?: SortOrder
  }

  export type JobLockMinOrderByAggregateInput = {
    name?: SortOrder
    lockedUntil?: SortOrder
    lockedBy?: SortOrder
  }

  export type SubscriptionCreateNestedManyWithoutPlanInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type SubscriptionUncheckedCreateNestedManyWithoutPlanInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumPlanTierFieldUpdateOperationsInput = {
    set?: $Enums.PlanTier
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SubscriptionUpdateManyWithoutPlanNestedInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutPlanInput | SubscriptionUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutPlanInput | SubscriptionUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutPlanInput | SubscriptionUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type SubscriptionUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutPlanInput | SubscriptionUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutPlanInput | SubscriptionUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutPlanInput | SubscriptionUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type PlanCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: PlanCreateOrConnectWithoutSubscriptionsInput
    connect?: PlanWhereUniqueInput
  }

  export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type PlanUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: PlanCreateOrConnectWithoutSubscriptionsInput
    upsert?: PlanUpsertWithoutSubscriptionsInput
    connect?: PlanWhereUniqueInput
    update?: XOR<XOR<PlanUpdateToOneWithWhereWithoutSubscriptionsInput, PlanUpdateWithoutSubscriptionsInput>, PlanUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type EnumOutboxStatusFieldUpdateOperationsInput = {
    set?: $Enums.OutboxStatus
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

  export type NestedEnumPlanTierFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | EnumPlanTierFieldRefInput<$PrismaModel>
    in?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    not?: NestedEnumPlanTierFilter<$PrismaModel> | $Enums.PlanTier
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

  export type NestedEnumPlanTierWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PlanTier | EnumPlanTierFieldRefInput<$PrismaModel>
    in?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    notIn?: $Enums.PlanTier[] | ListEnumPlanTierFieldRefInput<$PrismaModel>
    not?: NestedEnumPlanTierWithAggregatesFilter<$PrismaModel> | $Enums.PlanTier
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPlanTierFilter<$PrismaModel>
    _max?: NestedEnumPlanTierFilter<$PrismaModel>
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

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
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

  export type NestedEnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedEnumOutboxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusFilter<$PrismaModel> | $Enums.OutboxStatus
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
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

  export type NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OutboxStatus | EnumOutboxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OutboxStatus[] | ListEnumOutboxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOutboxStatusWithAggregatesFilter<$PrismaModel> | $Enums.OutboxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOutboxStatusFilter<$PrismaModel>
    _max?: NestedEnumOutboxStatusFilter<$PrismaModel>
  }

  export type SubscriptionCreateWithoutPlanInput = {
    id?: string
    businessId: string
    status?: $Enums.SubscriptionStatus
    autoRenew?: boolean
    currentPeriodStart: Date | string
    currentPeriodEnd: Date | string
    paymentProvider?: string | null
    externalReference?: string | null
    expiredNotifiedAt?: Date | string | null
    expiryReminderSentFor?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUncheckedCreateWithoutPlanInput = {
    id?: string
    businessId: string
    status?: $Enums.SubscriptionStatus
    autoRenew?: boolean
    currentPeriodStart: Date | string
    currentPeriodEnd: Date | string
    paymentProvider?: string | null
    externalReference?: string | null
    expiredNotifiedAt?: Date | string | null
    expiryReminderSentFor?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionCreateOrConnectWithoutPlanInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput>
  }

  export type SubscriptionCreateManyPlanInputEnvelope = {
    data: SubscriptionCreateManyPlanInput | SubscriptionCreateManyPlanInput[]
    skipDuplicates?: boolean
  }

  export type SubscriptionUpsertWithWhereUniqueWithoutPlanInput = {
    where: SubscriptionWhereUniqueInput
    update: XOR<SubscriptionUpdateWithoutPlanInput, SubscriptionUncheckedUpdateWithoutPlanInput>
    create: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput>
  }

  export type SubscriptionUpdateWithWhereUniqueWithoutPlanInput = {
    where: SubscriptionWhereUniqueInput
    data: XOR<SubscriptionUpdateWithoutPlanInput, SubscriptionUncheckedUpdateWithoutPlanInput>
  }

  export type SubscriptionUpdateManyWithWhereWithoutPlanInput = {
    where: SubscriptionScalarWhereInput
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyWithoutPlanInput>
  }

  export type SubscriptionScalarWhereInput = {
    AND?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
    OR?: SubscriptionScalarWhereInput[]
    NOT?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
    id?: StringFilter<"Subscription"> | string
    businessId?: StringFilter<"Subscription"> | string
    planId?: StringFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    autoRenew?: BoolFilter<"Subscription"> | boolean
    currentPeriodStart?: DateTimeFilter<"Subscription"> | Date | string
    currentPeriodEnd?: DateTimeFilter<"Subscription"> | Date | string
    paymentProvider?: StringNullableFilter<"Subscription"> | string | null
    externalReference?: StringNullableFilter<"Subscription"> | string | null
    expiredNotifiedAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    expiryReminderSentFor?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
  }

  export type PlanCreateWithoutSubscriptionsInput = {
    id?: string
    tier: $Enums.PlanTier
    name: string
    priceCents: number
    messageLimit?: number | null
    durationDays: number
    paddlePriceId?: string | null
    createdAt?: Date | string
  }

  export type PlanUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    tier: $Enums.PlanTier
    name: string
    priceCents: number
    messageLimit?: number | null
    durationDays: number
    paddlePriceId?: string | null
    createdAt?: Date | string
  }

  export type PlanCreateOrConnectWithoutSubscriptionsInput = {
    where: PlanWhereUniqueInput
    create: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
  }

  export type PlanUpsertWithoutSubscriptionsInput = {
    update: XOR<PlanUpdateWithoutSubscriptionsInput, PlanUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
    where?: PlanWhereInput
  }

  export type PlanUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: PlanWhereInput
    data: XOR<PlanUpdateWithoutSubscriptionsInput, PlanUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type PlanUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier
    name?: StringFieldUpdateOperationsInput | string
    priceCents?: IntFieldUpdateOperationsInput | number
    messageLimit?: NullableIntFieldUpdateOperationsInput | number | null
    durationDays?: IntFieldUpdateOperationsInput | number
    paddlePriceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlanUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tier?: EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier
    name?: StringFieldUpdateOperationsInput | string
    priceCents?: IntFieldUpdateOperationsInput | number
    messageLimit?: NullableIntFieldUpdateOperationsInput | number | null
    durationDays?: IntFieldUpdateOperationsInput | number
    paddlePriceId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateManyPlanInput = {
    id?: string
    businessId: string
    status?: $Enums.SubscriptionStatus
    autoRenew?: boolean
    currentPeriodStart: Date | string
    currentPeriodEnd: Date | string
    paymentProvider?: string | null
    externalReference?: string | null
    expiredNotifiedAt?: Date | string | null
    expiryReminderSentFor?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateWithoutPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionUncheckedUpdateWithoutPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionUncheckedUpdateManyWithoutPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    businessId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    autoRenew?: BoolFieldUpdateOperationsInput | boolean
    currentPeriodStart?: DateTimeFieldUpdateOperationsInput | Date | string
    currentPeriodEnd?: DateTimeFieldUpdateOperationsInput | Date | string
    paymentProvider?: NullableStringFieldUpdateOperationsInput | string | null
    externalReference?: NullableStringFieldUpdateOperationsInput | string | null
    expiredNotifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiryReminderSentFor?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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