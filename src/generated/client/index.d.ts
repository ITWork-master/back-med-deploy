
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
 * Model Utilisateur
 * 
 */
export type Utilisateur = $Result.DefaultSelection<Prisma.$UtilisateurPayload>
/**
 * Model Patient
 * 
 */
export type Patient = $Result.DefaultSelection<Prisma.$PatientPayload>
/**
 * Model DossierMedical
 * 
 */
export type DossierMedical = $Result.DefaultSelection<Prisma.$DossierMedicalPayload>
/**
 * Model FichierConsultation
 * 
 */
export type FichierConsultation = $Result.DefaultSelection<Prisma.$FichierConsultationPayload>
/**
 * Model SuiviMedical
 * 
 */
export type SuiviMedical = $Result.DefaultSelection<Prisma.$SuiviMedicalPayload>
/**
 * Model Garde
 * 
 */
export type Garde = $Result.DefaultSelection<Prisma.$GardePayload>
/**
 * Model RendezVous
 * 
 */
export type RendezVous = $Result.DefaultSelection<Prisma.$RendezVousPayload>
/**
 * Model HistoriqueAction
 * 
 */
export type HistoriqueAction = $Result.DefaultSelection<Prisma.$HistoriqueActionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const RoleUtilisateur: {
  Secretaire: 'Secretaire',
  Infirmiere: 'Infirmiere',
  Medecin_Chef: 'Medecin_Chef'
};

export type RoleUtilisateur = (typeof RoleUtilisateur)[keyof typeof RoleUtilisateur]


export const TypeConsultationEnum: {
  Nouvelle: 'Nouvelle',
  Suivi: 'Suivi'
};

export type TypeConsultationEnum = (typeof TypeConsultationEnum)[keyof typeof TypeConsultationEnum]


export const TypeSuiviEnum: {
  Grossesse: 'Grossesse',
  Cycle: 'Cycle',
  Pathologie_Chronique: 'Pathologie_Chronique'
};

export type TypeSuiviEnum = (typeof TypeSuiviEnum)[keyof typeof TypeSuiviEnum]


export const TypeGardeEnum: {
  JOUR: 'JOUR',
  NUIT: 'NUIT',
  WEEK_END: 'WEEK_END'
};

export type TypeGardeEnum = (typeof TypeGardeEnum)[keyof typeof TypeGardeEnum]


export const StatutRendezVous: {
  PROGRAMME: 'PROGRAMME',
  CONFIRME: 'CONFIRME',
  ANNULE: 'ANNULE',
  TERMINE: 'TERMINE',
  ABSENT: 'ABSENT'
};

export type StatutRendezVous = (typeof StatutRendezVous)[keyof typeof StatutRendezVous]


export const ActionType: {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  VIEW: 'VIEW',
  OTHER: 'OTHER'
};

export type ActionType = (typeof ActionType)[keyof typeof ActionType]

}

export type RoleUtilisateur = $Enums.RoleUtilisateur

export const RoleUtilisateur: typeof $Enums.RoleUtilisateur

export type TypeConsultationEnum = $Enums.TypeConsultationEnum

export const TypeConsultationEnum: typeof $Enums.TypeConsultationEnum

export type TypeSuiviEnum = $Enums.TypeSuiviEnum

export const TypeSuiviEnum: typeof $Enums.TypeSuiviEnum

export type TypeGardeEnum = $Enums.TypeGardeEnum

export const TypeGardeEnum: typeof $Enums.TypeGardeEnum

export type StatutRendezVous = $Enums.StatutRendezVous

export const StatutRendezVous: typeof $Enums.StatutRendezVous

export type ActionType = $Enums.ActionType

export const ActionType: typeof $Enums.ActionType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Utilisateurs
 * const utilisateurs = await prisma.utilisateur.findMany()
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
   * // Fetch zero or more Utilisateurs
   * const utilisateurs = await prisma.utilisateur.findMany()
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
   * `prisma.utilisateur`: Exposes CRUD operations for the **Utilisateur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Utilisateurs
    * const utilisateurs = await prisma.utilisateur.findMany()
    * ```
    */
  get utilisateur(): Prisma.UtilisateurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.patient`: Exposes CRUD operations for the **Patient** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Patients
    * const patients = await prisma.patient.findMany()
    * ```
    */
  get patient(): Prisma.PatientDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dossierMedical`: Exposes CRUD operations for the **DossierMedical** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DossierMedicals
    * const dossierMedicals = await prisma.dossierMedical.findMany()
    * ```
    */
  get dossierMedical(): Prisma.DossierMedicalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fichierConsultation`: Exposes CRUD operations for the **FichierConsultation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FichierConsultations
    * const fichierConsultations = await prisma.fichierConsultation.findMany()
    * ```
    */
  get fichierConsultation(): Prisma.FichierConsultationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.suiviMedical`: Exposes CRUD operations for the **SuiviMedical** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SuiviMedicals
    * const suiviMedicals = await prisma.suiviMedical.findMany()
    * ```
    */
  get suiviMedical(): Prisma.SuiviMedicalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.garde`: Exposes CRUD operations for the **Garde** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Gardes
    * const gardes = await prisma.garde.findMany()
    * ```
    */
  get garde(): Prisma.GardeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rendezVous`: Exposes CRUD operations for the **RendezVous** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RendezVous
    * const rendezVous = await prisma.rendezVous.findMany()
    * ```
    */
  get rendezVous(): Prisma.RendezVousDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.historiqueAction`: Exposes CRUD operations for the **HistoriqueAction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HistoriqueActions
    * const historiqueActions = await prisma.historiqueAction.findMany()
    * ```
    */
  get historiqueAction(): Prisma.HistoriqueActionDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.16.3
   * Query Engine version: bb420e667c1820a8c05a38023385f6cc7ef8e83a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
    Utilisateur: 'Utilisateur',
    Patient: 'Patient',
    DossierMedical: 'DossierMedical',
    FichierConsultation: 'FichierConsultation',
    SuiviMedical: 'SuiviMedical',
    Garde: 'Garde',
    RendezVous: 'RendezVous',
    HistoriqueAction: 'HistoriqueAction'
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
      modelProps: "utilisateur" | "patient" | "dossierMedical" | "fichierConsultation" | "suiviMedical" | "garde" | "rendezVous" | "historiqueAction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Utilisateur: {
        payload: Prisma.$UtilisateurPayload<ExtArgs>
        fields: Prisma.UtilisateurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UtilisateurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UtilisateurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          findFirst: {
            args: Prisma.UtilisateurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UtilisateurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          findMany: {
            args: Prisma.UtilisateurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          create: {
            args: Prisma.UtilisateurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          createMany: {
            args: Prisma.UtilisateurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UtilisateurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          delete: {
            args: Prisma.UtilisateurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          update: {
            args: Prisma.UtilisateurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          deleteMany: {
            args: Prisma.UtilisateurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UtilisateurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UtilisateurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          upsert: {
            args: Prisma.UtilisateurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          aggregate: {
            args: Prisma.UtilisateurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUtilisateur>
          }
          groupBy: {
            args: Prisma.UtilisateurGroupByArgs<ExtArgs>
            result: $Utils.Optional<UtilisateurGroupByOutputType>[]
          }
          count: {
            args: Prisma.UtilisateurCountArgs<ExtArgs>
            result: $Utils.Optional<UtilisateurCountAggregateOutputType> | number
          }
        }
      }
      Patient: {
        payload: Prisma.$PatientPayload<ExtArgs>
        fields: Prisma.PatientFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PatientFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PatientFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>
          }
          findFirst: {
            args: Prisma.PatientFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PatientFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>
          }
          findMany: {
            args: Prisma.PatientFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>[]
          }
          create: {
            args: Prisma.PatientCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>
          }
          createMany: {
            args: Prisma.PatientCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PatientCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>[]
          }
          delete: {
            args: Prisma.PatientDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>
          }
          update: {
            args: Prisma.PatientUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>
          }
          deleteMany: {
            args: Prisma.PatientDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PatientUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PatientUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>[]
          }
          upsert: {
            args: Prisma.PatientUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PatientPayload>
          }
          aggregate: {
            args: Prisma.PatientAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePatient>
          }
          groupBy: {
            args: Prisma.PatientGroupByArgs<ExtArgs>
            result: $Utils.Optional<PatientGroupByOutputType>[]
          }
          count: {
            args: Prisma.PatientCountArgs<ExtArgs>
            result: $Utils.Optional<PatientCountAggregateOutputType> | number
          }
        }
      }
      DossierMedical: {
        payload: Prisma.$DossierMedicalPayload<ExtArgs>
        fields: Prisma.DossierMedicalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DossierMedicalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DossierMedicalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>
          }
          findFirst: {
            args: Prisma.DossierMedicalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DossierMedicalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>
          }
          findMany: {
            args: Prisma.DossierMedicalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>[]
          }
          create: {
            args: Prisma.DossierMedicalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>
          }
          createMany: {
            args: Prisma.DossierMedicalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DossierMedicalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>[]
          }
          delete: {
            args: Prisma.DossierMedicalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>
          }
          update: {
            args: Prisma.DossierMedicalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>
          }
          deleteMany: {
            args: Prisma.DossierMedicalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DossierMedicalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DossierMedicalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>[]
          }
          upsert: {
            args: Prisma.DossierMedicalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DossierMedicalPayload>
          }
          aggregate: {
            args: Prisma.DossierMedicalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDossierMedical>
          }
          groupBy: {
            args: Prisma.DossierMedicalGroupByArgs<ExtArgs>
            result: $Utils.Optional<DossierMedicalGroupByOutputType>[]
          }
          count: {
            args: Prisma.DossierMedicalCountArgs<ExtArgs>
            result: $Utils.Optional<DossierMedicalCountAggregateOutputType> | number
          }
        }
      }
      FichierConsultation: {
        payload: Prisma.$FichierConsultationPayload<ExtArgs>
        fields: Prisma.FichierConsultationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FichierConsultationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FichierConsultationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>
          }
          findFirst: {
            args: Prisma.FichierConsultationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FichierConsultationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>
          }
          findMany: {
            args: Prisma.FichierConsultationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>[]
          }
          create: {
            args: Prisma.FichierConsultationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>
          }
          createMany: {
            args: Prisma.FichierConsultationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FichierConsultationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>[]
          }
          delete: {
            args: Prisma.FichierConsultationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>
          }
          update: {
            args: Prisma.FichierConsultationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>
          }
          deleteMany: {
            args: Prisma.FichierConsultationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FichierConsultationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FichierConsultationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>[]
          }
          upsert: {
            args: Prisma.FichierConsultationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FichierConsultationPayload>
          }
          aggregate: {
            args: Prisma.FichierConsultationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFichierConsultation>
          }
          groupBy: {
            args: Prisma.FichierConsultationGroupByArgs<ExtArgs>
            result: $Utils.Optional<FichierConsultationGroupByOutputType>[]
          }
          count: {
            args: Prisma.FichierConsultationCountArgs<ExtArgs>
            result: $Utils.Optional<FichierConsultationCountAggregateOutputType> | number
          }
        }
      }
      SuiviMedical: {
        payload: Prisma.$SuiviMedicalPayload<ExtArgs>
        fields: Prisma.SuiviMedicalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SuiviMedicalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SuiviMedicalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>
          }
          findFirst: {
            args: Prisma.SuiviMedicalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SuiviMedicalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>
          }
          findMany: {
            args: Prisma.SuiviMedicalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>[]
          }
          create: {
            args: Prisma.SuiviMedicalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>
          }
          createMany: {
            args: Prisma.SuiviMedicalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SuiviMedicalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>[]
          }
          delete: {
            args: Prisma.SuiviMedicalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>
          }
          update: {
            args: Prisma.SuiviMedicalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>
          }
          deleteMany: {
            args: Prisma.SuiviMedicalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SuiviMedicalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SuiviMedicalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>[]
          }
          upsert: {
            args: Prisma.SuiviMedicalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SuiviMedicalPayload>
          }
          aggregate: {
            args: Prisma.SuiviMedicalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSuiviMedical>
          }
          groupBy: {
            args: Prisma.SuiviMedicalGroupByArgs<ExtArgs>
            result: $Utils.Optional<SuiviMedicalGroupByOutputType>[]
          }
          count: {
            args: Prisma.SuiviMedicalCountArgs<ExtArgs>
            result: $Utils.Optional<SuiviMedicalCountAggregateOutputType> | number
          }
        }
      }
      Garde: {
        payload: Prisma.$GardePayload<ExtArgs>
        fields: Prisma.GardeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GardeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GardeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>
          }
          findFirst: {
            args: Prisma.GardeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GardeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>
          }
          findMany: {
            args: Prisma.GardeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>[]
          }
          create: {
            args: Prisma.GardeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>
          }
          createMany: {
            args: Prisma.GardeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GardeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>[]
          }
          delete: {
            args: Prisma.GardeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>
          }
          update: {
            args: Prisma.GardeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>
          }
          deleteMany: {
            args: Prisma.GardeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GardeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GardeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>[]
          }
          upsert: {
            args: Prisma.GardeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GardePayload>
          }
          aggregate: {
            args: Prisma.GardeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGarde>
          }
          groupBy: {
            args: Prisma.GardeGroupByArgs<ExtArgs>
            result: $Utils.Optional<GardeGroupByOutputType>[]
          }
          count: {
            args: Prisma.GardeCountArgs<ExtArgs>
            result: $Utils.Optional<GardeCountAggregateOutputType> | number
          }
        }
      }
      RendezVous: {
        payload: Prisma.$RendezVousPayload<ExtArgs>
        fields: Prisma.RendezVousFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RendezVousFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RendezVousFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>
          }
          findFirst: {
            args: Prisma.RendezVousFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RendezVousFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>
          }
          findMany: {
            args: Prisma.RendezVousFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>[]
          }
          create: {
            args: Prisma.RendezVousCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>
          }
          createMany: {
            args: Prisma.RendezVousCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RendezVousCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>[]
          }
          delete: {
            args: Prisma.RendezVousDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>
          }
          update: {
            args: Prisma.RendezVousUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>
          }
          deleteMany: {
            args: Prisma.RendezVousDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RendezVousUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RendezVousUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>[]
          }
          upsert: {
            args: Prisma.RendezVousUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RendezVousPayload>
          }
          aggregate: {
            args: Prisma.RendezVousAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRendezVous>
          }
          groupBy: {
            args: Prisma.RendezVousGroupByArgs<ExtArgs>
            result: $Utils.Optional<RendezVousGroupByOutputType>[]
          }
          count: {
            args: Prisma.RendezVousCountArgs<ExtArgs>
            result: $Utils.Optional<RendezVousCountAggregateOutputType> | number
          }
        }
      }
      HistoriqueAction: {
        payload: Prisma.$HistoriqueActionPayload<ExtArgs>
        fields: Prisma.HistoriqueActionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HistoriqueActionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HistoriqueActionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>
          }
          findFirst: {
            args: Prisma.HistoriqueActionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HistoriqueActionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>
          }
          findMany: {
            args: Prisma.HistoriqueActionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>[]
          }
          create: {
            args: Prisma.HistoriqueActionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>
          }
          createMany: {
            args: Prisma.HistoriqueActionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HistoriqueActionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>[]
          }
          delete: {
            args: Prisma.HistoriqueActionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>
          }
          update: {
            args: Prisma.HistoriqueActionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>
          }
          deleteMany: {
            args: Prisma.HistoriqueActionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HistoriqueActionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HistoriqueActionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>[]
          }
          upsert: {
            args: Prisma.HistoriqueActionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoriqueActionPayload>
          }
          aggregate: {
            args: Prisma.HistoriqueActionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHistoriqueAction>
          }
          groupBy: {
            args: Prisma.HistoriqueActionGroupByArgs<ExtArgs>
            result: $Utils.Optional<HistoriqueActionGroupByOutputType>[]
          }
          count: {
            args: Prisma.HistoriqueActionCountArgs<ExtArgs>
            result: $Utils.Optional<HistoriqueActionCountAggregateOutputType> | number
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
    utilisateur?: UtilisateurOmit
    patient?: PatientOmit
    dossierMedical?: DossierMedicalOmit
    fichierConsultation?: FichierConsultationOmit
    suiviMedical?: SuiviMedicalOmit
    garde?: GardeOmit
    rendezVous?: RendezVousOmit
    historiqueAction?: HistoriqueActionOmit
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
   * Count Type UtilisateurCountOutputType
   */

  export type UtilisateurCountOutputType = {
    dossiersCreees: number
    consultationsCreees: number
    Garde: number
    RendezVous: number
    historiqueAction: number
  }

  export type UtilisateurCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dossiersCreees?: boolean | UtilisateurCountOutputTypeCountDossiersCreeesArgs
    consultationsCreees?: boolean | UtilisateurCountOutputTypeCountConsultationsCreeesArgs
    Garde?: boolean | UtilisateurCountOutputTypeCountGardeArgs
    RendezVous?: boolean | UtilisateurCountOutputTypeCountRendezVousArgs
    historiqueAction?: boolean | UtilisateurCountOutputTypeCountHistoriqueActionArgs
  }

  // Custom InputTypes
  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UtilisateurCountOutputType
     */
    select?: UtilisateurCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountDossiersCreeesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DossierMedicalWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountConsultationsCreeesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FichierConsultationWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountGardeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GardeWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountRendezVousArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RendezVousWhereInput
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountHistoriqueActionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HistoriqueActionWhereInput
  }


  /**
   * Count Type PatientCountOutputType
   */

  export type PatientCountOutputType = {
    RendezVous: number
  }

  export type PatientCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    RendezVous?: boolean | PatientCountOutputTypeCountRendezVousArgs
  }

  // Custom InputTypes
  /**
   * PatientCountOutputType without action
   */
  export type PatientCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PatientCountOutputType
     */
    select?: PatientCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PatientCountOutputType without action
   */
  export type PatientCountOutputTypeCountRendezVousArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RendezVousWhereInput
  }


  /**
   * Count Type DossierMedicalCountOutputType
   */

  export type DossierMedicalCountOutputType = {
    fichiersConsultation: number
  }

  export type DossierMedicalCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fichiersConsultation?: boolean | DossierMedicalCountOutputTypeCountFichiersConsultationArgs
  }

  // Custom InputTypes
  /**
   * DossierMedicalCountOutputType without action
   */
  export type DossierMedicalCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedicalCountOutputType
     */
    select?: DossierMedicalCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DossierMedicalCountOutputType without action
   */
  export type DossierMedicalCountOutputTypeCountFichiersConsultationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FichierConsultationWhereInput
  }


  /**
   * Count Type FichierConsultationCountOutputType
   */

  export type FichierConsultationCountOutputType = {
    suivisMedicaux: number
  }

  export type FichierConsultationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    suivisMedicaux?: boolean | FichierConsultationCountOutputTypeCountSuivisMedicauxArgs
  }

  // Custom InputTypes
  /**
   * FichierConsultationCountOutputType without action
   */
  export type FichierConsultationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultationCountOutputType
     */
    select?: FichierConsultationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FichierConsultationCountOutputType without action
   */
  export type FichierConsultationCountOutputTypeCountSuivisMedicauxArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SuiviMedicalWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Utilisateur
   */

  export type AggregateUtilisateur = {
    _count: UtilisateurCountAggregateOutputType | null
    _avg: UtilisateurAvgAggregateOutputType | null
    _sum: UtilisateurSumAggregateOutputType | null
    _min: UtilisateurMinAggregateOutputType | null
    _max: UtilisateurMaxAggregateOutputType | null
  }

  export type UtilisateurAvgAggregateOutputType = {
    id: number | null
  }

  export type UtilisateurSumAggregateOutputType = {
    id: number | null
  }

  export type UtilisateurMinAggregateOutputType = {
    id: number | null
    nom: string | null
    prenom: string | null
    email: string | null
    mot_de_passe: string | null
    role: $Enums.RoleUtilisateur | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UtilisateurMaxAggregateOutputType = {
    id: number | null
    nom: string | null
    prenom: string | null
    email: string | null
    mot_de_passe: string | null
    role: $Enums.RoleUtilisateur | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UtilisateurCountAggregateOutputType = {
    id: number
    nom: number
    prenom: number
    email: number
    mot_de_passe: number
    role: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UtilisateurAvgAggregateInputType = {
    id?: true
  }

  export type UtilisateurSumAggregateInputType = {
    id?: true
  }

  export type UtilisateurMinAggregateInputType = {
    id?: true
    nom?: true
    prenom?: true
    email?: true
    mot_de_passe?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UtilisateurMaxAggregateInputType = {
    id?: true
    nom?: true
    prenom?: true
    email?: true
    mot_de_passe?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UtilisateurCountAggregateInputType = {
    id?: true
    nom?: true
    prenom?: true
    email?: true
    mot_de_passe?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UtilisateurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateur to aggregate.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Utilisateurs
    **/
    _count?: true | UtilisateurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UtilisateurAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UtilisateurSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UtilisateurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UtilisateurMaxAggregateInputType
  }

  export type GetUtilisateurAggregateType<T extends UtilisateurAggregateArgs> = {
        [P in keyof T & keyof AggregateUtilisateur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUtilisateur[P]>
      : GetScalarType<T[P], AggregateUtilisateur[P]>
  }




  export type UtilisateurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UtilisateurWhereInput
    orderBy?: UtilisateurOrderByWithAggregationInput | UtilisateurOrderByWithAggregationInput[]
    by: UtilisateurScalarFieldEnum[] | UtilisateurScalarFieldEnum
    having?: UtilisateurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UtilisateurCountAggregateInputType | true
    _avg?: UtilisateurAvgAggregateInputType
    _sum?: UtilisateurSumAggregateInputType
    _min?: UtilisateurMinAggregateInputType
    _max?: UtilisateurMaxAggregateInputType
  }

  export type UtilisateurGroupByOutputType = {
    id: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: UtilisateurCountAggregateOutputType | null
    _avg: UtilisateurAvgAggregateOutputType | null
    _sum: UtilisateurSumAggregateOutputType | null
    _min: UtilisateurMinAggregateOutputType | null
    _max: UtilisateurMaxAggregateOutputType | null
  }

  type GetUtilisateurGroupByPayload<T extends UtilisateurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UtilisateurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UtilisateurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
            : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
        }
      >
    >


  export type UtilisateurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    prenom?: boolean
    email?: boolean
    mot_de_passe?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    dossiersCreees?: boolean | Utilisateur$dossiersCreeesArgs<ExtArgs>
    consultationsCreees?: boolean | Utilisateur$consultationsCreeesArgs<ExtArgs>
    Garde?: boolean | Utilisateur$GardeArgs<ExtArgs>
    RendezVous?: boolean | Utilisateur$RendezVousArgs<ExtArgs>
    historiqueAction?: boolean | Utilisateur$historiqueActionArgs<ExtArgs>
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    prenom?: boolean
    email?: boolean
    mot_de_passe?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    prenom?: boolean
    email?: boolean
    mot_de_passe?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectScalar = {
    id?: boolean
    nom?: boolean
    prenom?: boolean
    email?: boolean
    mot_de_passe?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UtilisateurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "prenom" | "email" | "mot_de_passe" | "role" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["utilisateur"]>
  export type UtilisateurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dossiersCreees?: boolean | Utilisateur$dossiersCreeesArgs<ExtArgs>
    consultationsCreees?: boolean | Utilisateur$consultationsCreeesArgs<ExtArgs>
    Garde?: boolean | Utilisateur$GardeArgs<ExtArgs>
    RendezVous?: boolean | Utilisateur$RendezVousArgs<ExtArgs>
    historiqueAction?: boolean | Utilisateur$historiqueActionArgs<ExtArgs>
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UtilisateurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UtilisateurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UtilisateurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Utilisateur"
    objects: {
      dossiersCreees: Prisma.$DossierMedicalPayload<ExtArgs>[]
      consultationsCreees: Prisma.$FichierConsultationPayload<ExtArgs>[]
      Garde: Prisma.$GardePayload<ExtArgs>[]
      RendezVous: Prisma.$RendezVousPayload<ExtArgs>[]
      historiqueAction: Prisma.$HistoriqueActionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nom: string
      prenom: string
      email: string
      mot_de_passe: string
      role: $Enums.RoleUtilisateur
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["utilisateur"]>
    composites: {}
  }

  type UtilisateurGetPayload<S extends boolean | null | undefined | UtilisateurDefaultArgs> = $Result.GetResult<Prisma.$UtilisateurPayload, S>

  type UtilisateurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UtilisateurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UtilisateurCountAggregateInputType | true
    }

  export interface UtilisateurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Utilisateur'], meta: { name: 'Utilisateur' } }
    /**
     * Find zero or one Utilisateur that matches the filter.
     * @param {UtilisateurFindUniqueArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UtilisateurFindUniqueArgs>(args: SelectSubset<T, UtilisateurFindUniqueArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Utilisateur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UtilisateurFindUniqueOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UtilisateurFindUniqueOrThrowArgs>(args: SelectSubset<T, UtilisateurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Utilisateur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UtilisateurFindFirstArgs>(args?: SelectSubset<T, UtilisateurFindFirstArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Utilisateur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UtilisateurFindFirstOrThrowArgs>(args?: SelectSubset<T, UtilisateurFindFirstOrThrowArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Utilisateurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany()
     * 
     * // Get first 10 Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UtilisateurFindManyArgs>(args?: SelectSubset<T, UtilisateurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Utilisateur.
     * @param {UtilisateurCreateArgs} args - Arguments to create a Utilisateur.
     * @example
     * // Create one Utilisateur
     * const Utilisateur = await prisma.utilisateur.create({
     *   data: {
     *     // ... data to create a Utilisateur
     *   }
     * })
     * 
     */
    create<T extends UtilisateurCreateArgs>(args: SelectSubset<T, UtilisateurCreateArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Utilisateurs.
     * @param {UtilisateurCreateManyArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UtilisateurCreateManyArgs>(args?: SelectSubset<T, UtilisateurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Utilisateurs and returns the data saved in the database.
     * @param {UtilisateurCreateManyAndReturnArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UtilisateurCreateManyAndReturnArgs>(args?: SelectSubset<T, UtilisateurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Utilisateur.
     * @param {UtilisateurDeleteArgs} args - Arguments to delete one Utilisateur.
     * @example
     * // Delete one Utilisateur
     * const Utilisateur = await prisma.utilisateur.delete({
     *   where: {
     *     // ... filter to delete one Utilisateur
     *   }
     * })
     * 
     */
    delete<T extends UtilisateurDeleteArgs>(args: SelectSubset<T, UtilisateurDeleteArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Utilisateur.
     * @param {UtilisateurUpdateArgs} args - Arguments to update one Utilisateur.
     * @example
     * // Update one Utilisateur
     * const utilisateur = await prisma.utilisateur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UtilisateurUpdateArgs>(args: SelectSubset<T, UtilisateurUpdateArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Utilisateurs.
     * @param {UtilisateurDeleteManyArgs} args - Arguments to filter Utilisateurs to delete.
     * @example
     * // Delete a few Utilisateurs
     * const { count } = await prisma.utilisateur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UtilisateurDeleteManyArgs>(args?: SelectSubset<T, UtilisateurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UtilisateurUpdateManyArgs>(args: SelectSubset<T, UtilisateurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Utilisateurs and returns the data updated in the database.
     * @param {UtilisateurUpdateManyAndReturnArgs} args - Arguments to update many Utilisateurs.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.updateManyAndReturn({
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
    updateManyAndReturn<T extends UtilisateurUpdateManyAndReturnArgs>(args: SelectSubset<T, UtilisateurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Utilisateur.
     * @param {UtilisateurUpsertArgs} args - Arguments to update or create a Utilisateur.
     * @example
     * // Update or create a Utilisateur
     * const utilisateur = await prisma.utilisateur.upsert({
     *   create: {
     *     // ... data to create a Utilisateur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Utilisateur we want to update
     *   }
     * })
     */
    upsert<T extends UtilisateurUpsertArgs>(args: SelectSubset<T, UtilisateurUpsertArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurCountArgs} args - Arguments to filter Utilisateurs to count.
     * @example
     * // Count the number of Utilisateurs
     * const count = await prisma.utilisateur.count({
     *   where: {
     *     // ... the filter for the Utilisateurs we want to count
     *   }
     * })
    **/
    count<T extends UtilisateurCountArgs>(
      args?: Subset<T, UtilisateurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UtilisateurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UtilisateurAggregateArgs>(args: Subset<T, UtilisateurAggregateArgs>): Prisma.PrismaPromise<GetUtilisateurAggregateType<T>>

    /**
     * Group by Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurGroupByArgs} args - Group by arguments.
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
      T extends UtilisateurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UtilisateurGroupByArgs['orderBy'] }
        : { orderBy?: UtilisateurGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UtilisateurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUtilisateurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Utilisateur model
   */
  readonly fields: UtilisateurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Utilisateur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UtilisateurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    dossiersCreees<T extends Utilisateur$dossiersCreeesArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$dossiersCreeesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    consultationsCreees<T extends Utilisateur$consultationsCreeesArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$consultationsCreeesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    Garde<T extends Utilisateur$GardeArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$GardeArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    RendezVous<T extends Utilisateur$RendezVousArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$RendezVousArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    historiqueAction<T extends Utilisateur$historiqueActionArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$historiqueActionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Utilisateur model
   */
  interface UtilisateurFieldRefs {
    readonly id: FieldRef<"Utilisateur", 'Int'>
    readonly nom: FieldRef<"Utilisateur", 'String'>
    readonly prenom: FieldRef<"Utilisateur", 'String'>
    readonly email: FieldRef<"Utilisateur", 'String'>
    readonly mot_de_passe: FieldRef<"Utilisateur", 'String'>
    readonly role: FieldRef<"Utilisateur", 'RoleUtilisateur'>
    readonly isActive: FieldRef<"Utilisateur", 'Boolean'>
    readonly createdAt: FieldRef<"Utilisateur", 'DateTime'>
    readonly updatedAt: FieldRef<"Utilisateur", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Utilisateur findUnique
   */
  export type UtilisateurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur findUniqueOrThrow
   */
  export type UtilisateurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur findFirst
   */
  export type UtilisateurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur findFirstOrThrow
   */
  export type UtilisateurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur findMany
   */
  export type UtilisateurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateurs to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur create
   */
  export type UtilisateurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The data needed to create a Utilisateur.
     */
    data: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>
  }

  /**
   * Utilisateur createMany
   */
  export type UtilisateurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Utilisateur createManyAndReturn
   */
  export type UtilisateurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Utilisateur update
   */
  export type UtilisateurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The data needed to update a Utilisateur.
     */
    data: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>
    /**
     * Choose, which Utilisateur to update.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur updateMany
   */
  export type UtilisateurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<UtilisateurUpdateManyMutationInput, UtilisateurUncheckedUpdateManyInput>
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number
  }

  /**
   * Utilisateur updateManyAndReturn
   */
  export type UtilisateurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<UtilisateurUpdateManyMutationInput, UtilisateurUncheckedUpdateManyInput>
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number
  }

  /**
   * Utilisateur upsert
   */
  export type UtilisateurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The filter to search for the Utilisateur to update in case it exists.
     */
    where: UtilisateurWhereUniqueInput
    /**
     * In case the Utilisateur found by the `where` argument doesn't exist, create a new Utilisateur with this data.
     */
    create: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>
    /**
     * In case the Utilisateur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>
  }

  /**
   * Utilisateur delete
   */
  export type UtilisateurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter which Utilisateur to delete.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur deleteMany
   */
  export type UtilisateurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateurs to delete
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to delete.
     */
    limit?: number
  }

  /**
   * Utilisateur.dossiersCreees
   */
  export type Utilisateur$dossiersCreeesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    where?: DossierMedicalWhereInput
    orderBy?: DossierMedicalOrderByWithRelationInput | DossierMedicalOrderByWithRelationInput[]
    cursor?: DossierMedicalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DossierMedicalScalarFieldEnum | DossierMedicalScalarFieldEnum[]
  }

  /**
   * Utilisateur.consultationsCreees
   */
  export type Utilisateur$consultationsCreeesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    where?: FichierConsultationWhereInput
    orderBy?: FichierConsultationOrderByWithRelationInput | FichierConsultationOrderByWithRelationInput[]
    cursor?: FichierConsultationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FichierConsultationScalarFieldEnum | FichierConsultationScalarFieldEnum[]
  }

  /**
   * Utilisateur.Garde
   */
  export type Utilisateur$GardeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    where?: GardeWhereInput
    orderBy?: GardeOrderByWithRelationInput | GardeOrderByWithRelationInput[]
    cursor?: GardeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GardeScalarFieldEnum | GardeScalarFieldEnum[]
  }

  /**
   * Utilisateur.RendezVous
   */
  export type Utilisateur$RendezVousArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    where?: RendezVousWhereInput
    orderBy?: RendezVousOrderByWithRelationInput | RendezVousOrderByWithRelationInput[]
    cursor?: RendezVousWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RendezVousScalarFieldEnum | RendezVousScalarFieldEnum[]
  }

  /**
   * Utilisateur.historiqueAction
   */
  export type Utilisateur$historiqueActionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    where?: HistoriqueActionWhereInput
    orderBy?: HistoriqueActionOrderByWithRelationInput | HistoriqueActionOrderByWithRelationInput[]
    cursor?: HistoriqueActionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HistoriqueActionScalarFieldEnum | HistoriqueActionScalarFieldEnum[]
  }

  /**
   * Utilisateur without action
   */
  export type UtilisateurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
  }


  /**
   * Model Patient
   */

  export type AggregatePatient = {
    _count: PatientCountAggregateOutputType | null
    _avg: PatientAvgAggregateOutputType | null
    _sum: PatientSumAggregateOutputType | null
    _min: PatientMinAggregateOutputType | null
    _max: PatientMaxAggregateOutputType | null
  }

  export type PatientAvgAggregateOutputType = {
    id: number | null
  }

  export type PatientSumAggregateOutputType = {
    id: number | null
  }

  export type PatientMinAggregateOutputType = {
    id: number | null
    nom: string | null
    prenom: string | null
    dateNaissance: Date | null
    sexe: string | null
    adresse: string | null
    dateCreation: Date | null
  }

  export type PatientMaxAggregateOutputType = {
    id: number | null
    nom: string | null
    prenom: string | null
    dateNaissance: Date | null
    sexe: string | null
    adresse: string | null
    dateCreation: Date | null
  }

  export type PatientCountAggregateOutputType = {
    id: number
    nom: number
    prenom: number
    dateNaissance: number
    sexe: number
    adresse: number
    dateCreation: number
    _all: number
  }


  export type PatientAvgAggregateInputType = {
    id?: true
  }

  export type PatientSumAggregateInputType = {
    id?: true
  }

  export type PatientMinAggregateInputType = {
    id?: true
    nom?: true
    prenom?: true
    dateNaissance?: true
    sexe?: true
    adresse?: true
    dateCreation?: true
  }

  export type PatientMaxAggregateInputType = {
    id?: true
    nom?: true
    prenom?: true
    dateNaissance?: true
    sexe?: true
    adresse?: true
    dateCreation?: true
  }

  export type PatientCountAggregateInputType = {
    id?: true
    nom?: true
    prenom?: true
    dateNaissance?: true
    sexe?: true
    adresse?: true
    dateCreation?: true
    _all?: true
  }

  export type PatientAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Patient to aggregate.
     */
    where?: PatientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patients to fetch.
     */
    orderBy?: PatientOrderByWithRelationInput | PatientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PatientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Patients
    **/
    _count?: true | PatientCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PatientAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PatientSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PatientMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PatientMaxAggregateInputType
  }

  export type GetPatientAggregateType<T extends PatientAggregateArgs> = {
        [P in keyof T & keyof AggregatePatient]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePatient[P]>
      : GetScalarType<T[P], AggregatePatient[P]>
  }




  export type PatientGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PatientWhereInput
    orderBy?: PatientOrderByWithAggregationInput | PatientOrderByWithAggregationInput[]
    by: PatientScalarFieldEnum[] | PatientScalarFieldEnum
    having?: PatientScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PatientCountAggregateInputType | true
    _avg?: PatientAvgAggregateInputType
    _sum?: PatientSumAggregateInputType
    _min?: PatientMinAggregateInputType
    _max?: PatientMaxAggregateInputType
  }

  export type PatientGroupByOutputType = {
    id: number
    nom: string
    prenom: string
    dateNaissance: Date
    sexe: string | null
    adresse: string | null
    dateCreation: Date | null
    _count: PatientCountAggregateOutputType | null
    _avg: PatientAvgAggregateOutputType | null
    _sum: PatientSumAggregateOutputType | null
    _min: PatientMinAggregateOutputType | null
    _max: PatientMaxAggregateOutputType | null
  }

  type GetPatientGroupByPayload<T extends PatientGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PatientGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PatientGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PatientGroupByOutputType[P]>
            : GetScalarType<T[P], PatientGroupByOutputType[P]>
        }
      >
    >


  export type PatientSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    prenom?: boolean
    dateNaissance?: boolean
    sexe?: boolean
    adresse?: boolean
    dateCreation?: boolean
    dossierMedical?: boolean | Patient$dossierMedicalArgs<ExtArgs>
    RendezVous?: boolean | Patient$RendezVousArgs<ExtArgs>
    _count?: boolean | PatientCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["patient"]>

  export type PatientSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    prenom?: boolean
    dateNaissance?: boolean
    sexe?: boolean
    adresse?: boolean
    dateCreation?: boolean
  }, ExtArgs["result"]["patient"]>

  export type PatientSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    prenom?: boolean
    dateNaissance?: boolean
    sexe?: boolean
    adresse?: boolean
    dateCreation?: boolean
  }, ExtArgs["result"]["patient"]>

  export type PatientSelectScalar = {
    id?: boolean
    nom?: boolean
    prenom?: boolean
    dateNaissance?: boolean
    sexe?: boolean
    adresse?: boolean
    dateCreation?: boolean
  }

  export type PatientOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "prenom" | "dateNaissance" | "sexe" | "adresse" | "dateCreation", ExtArgs["result"]["patient"]>
  export type PatientInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dossierMedical?: boolean | Patient$dossierMedicalArgs<ExtArgs>
    RendezVous?: boolean | Patient$RendezVousArgs<ExtArgs>
    _count?: boolean | PatientCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PatientIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PatientIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PatientPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Patient"
    objects: {
      dossierMedical: Prisma.$DossierMedicalPayload<ExtArgs> | null
      RendezVous: Prisma.$RendezVousPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nom: string
      prenom: string
      dateNaissance: Date
      sexe: string | null
      adresse: string | null
      dateCreation: Date | null
    }, ExtArgs["result"]["patient"]>
    composites: {}
  }

  type PatientGetPayload<S extends boolean | null | undefined | PatientDefaultArgs> = $Result.GetResult<Prisma.$PatientPayload, S>

  type PatientCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PatientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PatientCountAggregateInputType | true
    }

  export interface PatientDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Patient'], meta: { name: 'Patient' } }
    /**
     * Find zero or one Patient that matches the filter.
     * @param {PatientFindUniqueArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PatientFindUniqueArgs>(args: SelectSubset<T, PatientFindUniqueArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Patient that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PatientFindUniqueOrThrowArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PatientFindUniqueOrThrowArgs>(args: SelectSubset<T, PatientFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Patient that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientFindFirstArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PatientFindFirstArgs>(args?: SelectSubset<T, PatientFindFirstArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Patient that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientFindFirstOrThrowArgs} args - Arguments to find a Patient
     * @example
     * // Get one Patient
     * const patient = await prisma.patient.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PatientFindFirstOrThrowArgs>(args?: SelectSubset<T, PatientFindFirstOrThrowArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Patients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Patients
     * const patients = await prisma.patient.findMany()
     * 
     * // Get first 10 Patients
     * const patients = await prisma.patient.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const patientWithIdOnly = await prisma.patient.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PatientFindManyArgs>(args?: SelectSubset<T, PatientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Patient.
     * @param {PatientCreateArgs} args - Arguments to create a Patient.
     * @example
     * // Create one Patient
     * const Patient = await prisma.patient.create({
     *   data: {
     *     // ... data to create a Patient
     *   }
     * })
     * 
     */
    create<T extends PatientCreateArgs>(args: SelectSubset<T, PatientCreateArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Patients.
     * @param {PatientCreateManyArgs} args - Arguments to create many Patients.
     * @example
     * // Create many Patients
     * const patient = await prisma.patient.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PatientCreateManyArgs>(args?: SelectSubset<T, PatientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Patients and returns the data saved in the database.
     * @param {PatientCreateManyAndReturnArgs} args - Arguments to create many Patients.
     * @example
     * // Create many Patients
     * const patient = await prisma.patient.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Patients and only return the `id`
     * const patientWithIdOnly = await prisma.patient.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PatientCreateManyAndReturnArgs>(args?: SelectSubset<T, PatientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Patient.
     * @param {PatientDeleteArgs} args - Arguments to delete one Patient.
     * @example
     * // Delete one Patient
     * const Patient = await prisma.patient.delete({
     *   where: {
     *     // ... filter to delete one Patient
     *   }
     * })
     * 
     */
    delete<T extends PatientDeleteArgs>(args: SelectSubset<T, PatientDeleteArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Patient.
     * @param {PatientUpdateArgs} args - Arguments to update one Patient.
     * @example
     * // Update one Patient
     * const patient = await prisma.patient.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PatientUpdateArgs>(args: SelectSubset<T, PatientUpdateArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Patients.
     * @param {PatientDeleteManyArgs} args - Arguments to filter Patients to delete.
     * @example
     * // Delete a few Patients
     * const { count } = await prisma.patient.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PatientDeleteManyArgs>(args?: SelectSubset<T, PatientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Patients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Patients
     * const patient = await prisma.patient.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PatientUpdateManyArgs>(args: SelectSubset<T, PatientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Patients and returns the data updated in the database.
     * @param {PatientUpdateManyAndReturnArgs} args - Arguments to update many Patients.
     * @example
     * // Update many Patients
     * const patient = await prisma.patient.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Patients and only return the `id`
     * const patientWithIdOnly = await prisma.patient.updateManyAndReturn({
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
    updateManyAndReturn<T extends PatientUpdateManyAndReturnArgs>(args: SelectSubset<T, PatientUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Patient.
     * @param {PatientUpsertArgs} args - Arguments to update or create a Patient.
     * @example
     * // Update or create a Patient
     * const patient = await prisma.patient.upsert({
     *   create: {
     *     // ... data to create a Patient
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Patient we want to update
     *   }
     * })
     */
    upsert<T extends PatientUpsertArgs>(args: SelectSubset<T, PatientUpsertArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Patients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientCountArgs} args - Arguments to filter Patients to count.
     * @example
     * // Count the number of Patients
     * const count = await prisma.patient.count({
     *   where: {
     *     // ... the filter for the Patients we want to count
     *   }
     * })
    **/
    count<T extends PatientCountArgs>(
      args?: Subset<T, PatientCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PatientCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Patient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PatientAggregateArgs>(args: Subset<T, PatientAggregateArgs>): Prisma.PrismaPromise<GetPatientAggregateType<T>>

    /**
     * Group by Patient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PatientGroupByArgs} args - Group by arguments.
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
      T extends PatientGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PatientGroupByArgs['orderBy'] }
        : { orderBy?: PatientGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PatientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPatientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Patient model
   */
  readonly fields: PatientFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Patient.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PatientClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    dossierMedical<T extends Patient$dossierMedicalArgs<ExtArgs> = {}>(args?: Subset<T, Patient$dossierMedicalArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    RendezVous<T extends Patient$RendezVousArgs<ExtArgs> = {}>(args?: Subset<T, Patient$RendezVousArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Patient model
   */
  interface PatientFieldRefs {
    readonly id: FieldRef<"Patient", 'Int'>
    readonly nom: FieldRef<"Patient", 'String'>
    readonly prenom: FieldRef<"Patient", 'String'>
    readonly dateNaissance: FieldRef<"Patient", 'DateTime'>
    readonly sexe: FieldRef<"Patient", 'String'>
    readonly adresse: FieldRef<"Patient", 'String'>
    readonly dateCreation: FieldRef<"Patient", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Patient findUnique
   */
  export type PatientFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * Filter, which Patient to fetch.
     */
    where: PatientWhereUniqueInput
  }

  /**
   * Patient findUniqueOrThrow
   */
  export type PatientFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * Filter, which Patient to fetch.
     */
    where: PatientWhereUniqueInput
  }

  /**
   * Patient findFirst
   */
  export type PatientFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * Filter, which Patient to fetch.
     */
    where?: PatientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patients to fetch.
     */
    orderBy?: PatientOrderByWithRelationInput | PatientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Patients.
     */
    cursor?: PatientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Patients.
     */
    distinct?: PatientScalarFieldEnum | PatientScalarFieldEnum[]
  }

  /**
   * Patient findFirstOrThrow
   */
  export type PatientFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * Filter, which Patient to fetch.
     */
    where?: PatientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patients to fetch.
     */
    orderBy?: PatientOrderByWithRelationInput | PatientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Patients.
     */
    cursor?: PatientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Patients.
     */
    distinct?: PatientScalarFieldEnum | PatientScalarFieldEnum[]
  }

  /**
   * Patient findMany
   */
  export type PatientFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * Filter, which Patients to fetch.
     */
    where?: PatientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Patients to fetch.
     */
    orderBy?: PatientOrderByWithRelationInput | PatientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Patients.
     */
    cursor?: PatientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Patients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Patients.
     */
    skip?: number
    distinct?: PatientScalarFieldEnum | PatientScalarFieldEnum[]
  }

  /**
   * Patient create
   */
  export type PatientCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * The data needed to create a Patient.
     */
    data: XOR<PatientCreateInput, PatientUncheckedCreateInput>
  }

  /**
   * Patient createMany
   */
  export type PatientCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Patients.
     */
    data: PatientCreateManyInput | PatientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Patient createManyAndReturn
   */
  export type PatientCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * The data used to create many Patients.
     */
    data: PatientCreateManyInput | PatientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Patient update
   */
  export type PatientUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * The data needed to update a Patient.
     */
    data: XOR<PatientUpdateInput, PatientUncheckedUpdateInput>
    /**
     * Choose, which Patient to update.
     */
    where: PatientWhereUniqueInput
  }

  /**
   * Patient updateMany
   */
  export type PatientUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Patients.
     */
    data: XOR<PatientUpdateManyMutationInput, PatientUncheckedUpdateManyInput>
    /**
     * Filter which Patients to update
     */
    where?: PatientWhereInput
    /**
     * Limit how many Patients to update.
     */
    limit?: number
  }

  /**
   * Patient updateManyAndReturn
   */
  export type PatientUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * The data used to update Patients.
     */
    data: XOR<PatientUpdateManyMutationInput, PatientUncheckedUpdateManyInput>
    /**
     * Filter which Patients to update
     */
    where?: PatientWhereInput
    /**
     * Limit how many Patients to update.
     */
    limit?: number
  }

  /**
   * Patient upsert
   */
  export type PatientUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * The filter to search for the Patient to update in case it exists.
     */
    where: PatientWhereUniqueInput
    /**
     * In case the Patient found by the `where` argument doesn't exist, create a new Patient with this data.
     */
    create: XOR<PatientCreateInput, PatientUncheckedCreateInput>
    /**
     * In case the Patient was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PatientUpdateInput, PatientUncheckedUpdateInput>
  }

  /**
   * Patient delete
   */
  export type PatientDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
    /**
     * Filter which Patient to delete.
     */
    where: PatientWhereUniqueInput
  }

  /**
   * Patient deleteMany
   */
  export type PatientDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Patients to delete
     */
    where?: PatientWhereInput
    /**
     * Limit how many Patients to delete.
     */
    limit?: number
  }

  /**
   * Patient.dossierMedical
   */
  export type Patient$dossierMedicalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    where?: DossierMedicalWhereInput
  }

  /**
   * Patient.RendezVous
   */
  export type Patient$RendezVousArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    where?: RendezVousWhereInput
    orderBy?: RendezVousOrderByWithRelationInput | RendezVousOrderByWithRelationInput[]
    cursor?: RendezVousWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RendezVousScalarFieldEnum | RendezVousScalarFieldEnum[]
  }

  /**
   * Patient without action
   */
  export type PatientDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Patient
     */
    select?: PatientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Patient
     */
    omit?: PatientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PatientInclude<ExtArgs> | null
  }


  /**
   * Model DossierMedical
   */

  export type AggregateDossierMedical = {
    _count: DossierMedicalCountAggregateOutputType | null
    _avg: DossierMedicalAvgAggregateOutputType | null
    _sum: DossierMedicalSumAggregateOutputType | null
    _min: DossierMedicalMinAggregateOutputType | null
    _max: DossierMedicalMaxAggregateOutputType | null
  }

  export type DossierMedicalAvgAggregateOutputType = {
    id: number | null
    patientId: number | null
    creePar: number | null
  }

  export type DossierMedicalSumAggregateOutputType = {
    id: number | null
    patientId: number | null
    creePar: number | null
  }

  export type DossierMedicalMinAggregateOutputType = {
    id: number | null
    patientId: number | null
    dateCreation: Date | null
    creePar: number | null
  }

  export type DossierMedicalMaxAggregateOutputType = {
    id: number | null
    patientId: number | null
    dateCreation: Date | null
    creePar: number | null
  }

  export type DossierMedicalCountAggregateOutputType = {
    id: number
    patientId: number
    dateCreation: number
    creePar: number
    _all: number
  }


  export type DossierMedicalAvgAggregateInputType = {
    id?: true
    patientId?: true
    creePar?: true
  }

  export type DossierMedicalSumAggregateInputType = {
    id?: true
    patientId?: true
    creePar?: true
  }

  export type DossierMedicalMinAggregateInputType = {
    id?: true
    patientId?: true
    dateCreation?: true
    creePar?: true
  }

  export type DossierMedicalMaxAggregateInputType = {
    id?: true
    patientId?: true
    dateCreation?: true
    creePar?: true
  }

  export type DossierMedicalCountAggregateInputType = {
    id?: true
    patientId?: true
    dateCreation?: true
    creePar?: true
    _all?: true
  }

  export type DossierMedicalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DossierMedical to aggregate.
     */
    where?: DossierMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DossierMedicals to fetch.
     */
    orderBy?: DossierMedicalOrderByWithRelationInput | DossierMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DossierMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DossierMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DossierMedicals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DossierMedicals
    **/
    _count?: true | DossierMedicalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DossierMedicalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DossierMedicalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DossierMedicalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DossierMedicalMaxAggregateInputType
  }

  export type GetDossierMedicalAggregateType<T extends DossierMedicalAggregateArgs> = {
        [P in keyof T & keyof AggregateDossierMedical]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDossierMedical[P]>
      : GetScalarType<T[P], AggregateDossierMedical[P]>
  }




  export type DossierMedicalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DossierMedicalWhereInput
    orderBy?: DossierMedicalOrderByWithAggregationInput | DossierMedicalOrderByWithAggregationInput[]
    by: DossierMedicalScalarFieldEnum[] | DossierMedicalScalarFieldEnum
    having?: DossierMedicalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DossierMedicalCountAggregateInputType | true
    _avg?: DossierMedicalAvgAggregateInputType
    _sum?: DossierMedicalSumAggregateInputType
    _min?: DossierMedicalMinAggregateInputType
    _max?: DossierMedicalMaxAggregateInputType
  }

  export type DossierMedicalGroupByOutputType = {
    id: number
    patientId: number
    dateCreation: Date | null
    creePar: number | null
    _count: DossierMedicalCountAggregateOutputType | null
    _avg: DossierMedicalAvgAggregateOutputType | null
    _sum: DossierMedicalSumAggregateOutputType | null
    _min: DossierMedicalMinAggregateOutputType | null
    _max: DossierMedicalMaxAggregateOutputType | null
  }

  type GetDossierMedicalGroupByPayload<T extends DossierMedicalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DossierMedicalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DossierMedicalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DossierMedicalGroupByOutputType[P]>
            : GetScalarType<T[P], DossierMedicalGroupByOutputType[P]>
        }
      >
    >


  export type DossierMedicalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    patientId?: boolean
    dateCreation?: boolean
    creePar?: boolean
    utilisateurCreateur?: boolean | DossierMedical$utilisateurCreateurArgs<ExtArgs>
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    fichiersConsultation?: boolean | DossierMedical$fichiersConsultationArgs<ExtArgs>
    _count?: boolean | DossierMedicalCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dossierMedical"]>

  export type DossierMedicalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    patientId?: boolean
    dateCreation?: boolean
    creePar?: boolean
    utilisateurCreateur?: boolean | DossierMedical$utilisateurCreateurArgs<ExtArgs>
    patient?: boolean | PatientDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dossierMedical"]>

  export type DossierMedicalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    patientId?: boolean
    dateCreation?: boolean
    creePar?: boolean
    utilisateurCreateur?: boolean | DossierMedical$utilisateurCreateurArgs<ExtArgs>
    patient?: boolean | PatientDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dossierMedical"]>

  export type DossierMedicalSelectScalar = {
    id?: boolean
    patientId?: boolean
    dateCreation?: boolean
    creePar?: boolean
  }

  export type DossierMedicalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "patientId" | "dateCreation" | "creePar", ExtArgs["result"]["dossierMedical"]>
  export type DossierMedicalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateurCreateur?: boolean | DossierMedical$utilisateurCreateurArgs<ExtArgs>
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    fichiersConsultation?: boolean | DossierMedical$fichiersConsultationArgs<ExtArgs>
    _count?: boolean | DossierMedicalCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DossierMedicalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateurCreateur?: boolean | DossierMedical$utilisateurCreateurArgs<ExtArgs>
    patient?: boolean | PatientDefaultArgs<ExtArgs>
  }
  export type DossierMedicalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateurCreateur?: boolean | DossierMedical$utilisateurCreateurArgs<ExtArgs>
    patient?: boolean | PatientDefaultArgs<ExtArgs>
  }

  export type $DossierMedicalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DossierMedical"
    objects: {
      utilisateurCreateur: Prisma.$UtilisateurPayload<ExtArgs> | null
      patient: Prisma.$PatientPayload<ExtArgs>
      fichiersConsultation: Prisma.$FichierConsultationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      patientId: number
      dateCreation: Date | null
      creePar: number | null
    }, ExtArgs["result"]["dossierMedical"]>
    composites: {}
  }

  type DossierMedicalGetPayload<S extends boolean | null | undefined | DossierMedicalDefaultArgs> = $Result.GetResult<Prisma.$DossierMedicalPayload, S>

  type DossierMedicalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DossierMedicalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DossierMedicalCountAggregateInputType | true
    }

  export interface DossierMedicalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DossierMedical'], meta: { name: 'DossierMedical' } }
    /**
     * Find zero or one DossierMedical that matches the filter.
     * @param {DossierMedicalFindUniqueArgs} args - Arguments to find a DossierMedical
     * @example
     * // Get one DossierMedical
     * const dossierMedical = await prisma.dossierMedical.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DossierMedicalFindUniqueArgs>(args: SelectSubset<T, DossierMedicalFindUniqueArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DossierMedical that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DossierMedicalFindUniqueOrThrowArgs} args - Arguments to find a DossierMedical
     * @example
     * // Get one DossierMedical
     * const dossierMedical = await prisma.dossierMedical.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DossierMedicalFindUniqueOrThrowArgs>(args: SelectSubset<T, DossierMedicalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DossierMedical that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalFindFirstArgs} args - Arguments to find a DossierMedical
     * @example
     * // Get one DossierMedical
     * const dossierMedical = await prisma.dossierMedical.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DossierMedicalFindFirstArgs>(args?: SelectSubset<T, DossierMedicalFindFirstArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DossierMedical that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalFindFirstOrThrowArgs} args - Arguments to find a DossierMedical
     * @example
     * // Get one DossierMedical
     * const dossierMedical = await prisma.dossierMedical.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DossierMedicalFindFirstOrThrowArgs>(args?: SelectSubset<T, DossierMedicalFindFirstOrThrowArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DossierMedicals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DossierMedicals
     * const dossierMedicals = await prisma.dossierMedical.findMany()
     * 
     * // Get first 10 DossierMedicals
     * const dossierMedicals = await prisma.dossierMedical.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const dossierMedicalWithIdOnly = await prisma.dossierMedical.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DossierMedicalFindManyArgs>(args?: SelectSubset<T, DossierMedicalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DossierMedical.
     * @param {DossierMedicalCreateArgs} args - Arguments to create a DossierMedical.
     * @example
     * // Create one DossierMedical
     * const DossierMedical = await prisma.dossierMedical.create({
     *   data: {
     *     // ... data to create a DossierMedical
     *   }
     * })
     * 
     */
    create<T extends DossierMedicalCreateArgs>(args: SelectSubset<T, DossierMedicalCreateArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DossierMedicals.
     * @param {DossierMedicalCreateManyArgs} args - Arguments to create many DossierMedicals.
     * @example
     * // Create many DossierMedicals
     * const dossierMedical = await prisma.dossierMedical.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DossierMedicalCreateManyArgs>(args?: SelectSubset<T, DossierMedicalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DossierMedicals and returns the data saved in the database.
     * @param {DossierMedicalCreateManyAndReturnArgs} args - Arguments to create many DossierMedicals.
     * @example
     * // Create many DossierMedicals
     * const dossierMedical = await prisma.dossierMedical.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DossierMedicals and only return the `id`
     * const dossierMedicalWithIdOnly = await prisma.dossierMedical.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DossierMedicalCreateManyAndReturnArgs>(args?: SelectSubset<T, DossierMedicalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DossierMedical.
     * @param {DossierMedicalDeleteArgs} args - Arguments to delete one DossierMedical.
     * @example
     * // Delete one DossierMedical
     * const DossierMedical = await prisma.dossierMedical.delete({
     *   where: {
     *     // ... filter to delete one DossierMedical
     *   }
     * })
     * 
     */
    delete<T extends DossierMedicalDeleteArgs>(args: SelectSubset<T, DossierMedicalDeleteArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DossierMedical.
     * @param {DossierMedicalUpdateArgs} args - Arguments to update one DossierMedical.
     * @example
     * // Update one DossierMedical
     * const dossierMedical = await prisma.dossierMedical.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DossierMedicalUpdateArgs>(args: SelectSubset<T, DossierMedicalUpdateArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DossierMedicals.
     * @param {DossierMedicalDeleteManyArgs} args - Arguments to filter DossierMedicals to delete.
     * @example
     * // Delete a few DossierMedicals
     * const { count } = await prisma.dossierMedical.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DossierMedicalDeleteManyArgs>(args?: SelectSubset<T, DossierMedicalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DossierMedicals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DossierMedicals
     * const dossierMedical = await prisma.dossierMedical.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DossierMedicalUpdateManyArgs>(args: SelectSubset<T, DossierMedicalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DossierMedicals and returns the data updated in the database.
     * @param {DossierMedicalUpdateManyAndReturnArgs} args - Arguments to update many DossierMedicals.
     * @example
     * // Update many DossierMedicals
     * const dossierMedical = await prisma.dossierMedical.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DossierMedicals and only return the `id`
     * const dossierMedicalWithIdOnly = await prisma.dossierMedical.updateManyAndReturn({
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
    updateManyAndReturn<T extends DossierMedicalUpdateManyAndReturnArgs>(args: SelectSubset<T, DossierMedicalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DossierMedical.
     * @param {DossierMedicalUpsertArgs} args - Arguments to update or create a DossierMedical.
     * @example
     * // Update or create a DossierMedical
     * const dossierMedical = await prisma.dossierMedical.upsert({
     *   create: {
     *     // ... data to create a DossierMedical
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DossierMedical we want to update
     *   }
     * })
     */
    upsert<T extends DossierMedicalUpsertArgs>(args: SelectSubset<T, DossierMedicalUpsertArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DossierMedicals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalCountArgs} args - Arguments to filter DossierMedicals to count.
     * @example
     * // Count the number of DossierMedicals
     * const count = await prisma.dossierMedical.count({
     *   where: {
     *     // ... the filter for the DossierMedicals we want to count
     *   }
     * })
    **/
    count<T extends DossierMedicalCountArgs>(
      args?: Subset<T, DossierMedicalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DossierMedicalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DossierMedical.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DossierMedicalAggregateArgs>(args: Subset<T, DossierMedicalAggregateArgs>): Prisma.PrismaPromise<GetDossierMedicalAggregateType<T>>

    /**
     * Group by DossierMedical.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DossierMedicalGroupByArgs} args - Group by arguments.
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
      T extends DossierMedicalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DossierMedicalGroupByArgs['orderBy'] }
        : { orderBy?: DossierMedicalGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DossierMedicalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDossierMedicalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DossierMedical model
   */
  readonly fields: DossierMedicalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DossierMedical.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DossierMedicalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateurCreateur<T extends DossierMedical$utilisateurCreateurArgs<ExtArgs> = {}>(args?: Subset<T, DossierMedical$utilisateurCreateurArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    patient<T extends PatientDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatientDefaultArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    fichiersConsultation<T extends DossierMedical$fichiersConsultationArgs<ExtArgs> = {}>(args?: Subset<T, DossierMedical$fichiersConsultationArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the DossierMedical model
   */
  interface DossierMedicalFieldRefs {
    readonly id: FieldRef<"DossierMedical", 'Int'>
    readonly patientId: FieldRef<"DossierMedical", 'Int'>
    readonly dateCreation: FieldRef<"DossierMedical", 'DateTime'>
    readonly creePar: FieldRef<"DossierMedical", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * DossierMedical findUnique
   */
  export type DossierMedicalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * Filter, which DossierMedical to fetch.
     */
    where: DossierMedicalWhereUniqueInput
  }

  /**
   * DossierMedical findUniqueOrThrow
   */
  export type DossierMedicalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * Filter, which DossierMedical to fetch.
     */
    where: DossierMedicalWhereUniqueInput
  }

  /**
   * DossierMedical findFirst
   */
  export type DossierMedicalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * Filter, which DossierMedical to fetch.
     */
    where?: DossierMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DossierMedicals to fetch.
     */
    orderBy?: DossierMedicalOrderByWithRelationInput | DossierMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DossierMedicals.
     */
    cursor?: DossierMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DossierMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DossierMedicals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DossierMedicals.
     */
    distinct?: DossierMedicalScalarFieldEnum | DossierMedicalScalarFieldEnum[]
  }

  /**
   * DossierMedical findFirstOrThrow
   */
  export type DossierMedicalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * Filter, which DossierMedical to fetch.
     */
    where?: DossierMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DossierMedicals to fetch.
     */
    orderBy?: DossierMedicalOrderByWithRelationInput | DossierMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DossierMedicals.
     */
    cursor?: DossierMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DossierMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DossierMedicals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DossierMedicals.
     */
    distinct?: DossierMedicalScalarFieldEnum | DossierMedicalScalarFieldEnum[]
  }

  /**
   * DossierMedical findMany
   */
  export type DossierMedicalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * Filter, which DossierMedicals to fetch.
     */
    where?: DossierMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DossierMedicals to fetch.
     */
    orderBy?: DossierMedicalOrderByWithRelationInput | DossierMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DossierMedicals.
     */
    cursor?: DossierMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DossierMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DossierMedicals.
     */
    skip?: number
    distinct?: DossierMedicalScalarFieldEnum | DossierMedicalScalarFieldEnum[]
  }

  /**
   * DossierMedical create
   */
  export type DossierMedicalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * The data needed to create a DossierMedical.
     */
    data: XOR<DossierMedicalCreateInput, DossierMedicalUncheckedCreateInput>
  }

  /**
   * DossierMedical createMany
   */
  export type DossierMedicalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DossierMedicals.
     */
    data: DossierMedicalCreateManyInput | DossierMedicalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DossierMedical createManyAndReturn
   */
  export type DossierMedicalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * The data used to create many DossierMedicals.
     */
    data: DossierMedicalCreateManyInput | DossierMedicalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DossierMedical update
   */
  export type DossierMedicalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * The data needed to update a DossierMedical.
     */
    data: XOR<DossierMedicalUpdateInput, DossierMedicalUncheckedUpdateInput>
    /**
     * Choose, which DossierMedical to update.
     */
    where: DossierMedicalWhereUniqueInput
  }

  /**
   * DossierMedical updateMany
   */
  export type DossierMedicalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DossierMedicals.
     */
    data: XOR<DossierMedicalUpdateManyMutationInput, DossierMedicalUncheckedUpdateManyInput>
    /**
     * Filter which DossierMedicals to update
     */
    where?: DossierMedicalWhereInput
    /**
     * Limit how many DossierMedicals to update.
     */
    limit?: number
  }

  /**
   * DossierMedical updateManyAndReturn
   */
  export type DossierMedicalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * The data used to update DossierMedicals.
     */
    data: XOR<DossierMedicalUpdateManyMutationInput, DossierMedicalUncheckedUpdateManyInput>
    /**
     * Filter which DossierMedicals to update
     */
    where?: DossierMedicalWhereInput
    /**
     * Limit how many DossierMedicals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DossierMedical upsert
   */
  export type DossierMedicalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * The filter to search for the DossierMedical to update in case it exists.
     */
    where: DossierMedicalWhereUniqueInput
    /**
     * In case the DossierMedical found by the `where` argument doesn't exist, create a new DossierMedical with this data.
     */
    create: XOR<DossierMedicalCreateInput, DossierMedicalUncheckedCreateInput>
    /**
     * In case the DossierMedical was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DossierMedicalUpdateInput, DossierMedicalUncheckedUpdateInput>
  }

  /**
   * DossierMedical delete
   */
  export type DossierMedicalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
    /**
     * Filter which DossierMedical to delete.
     */
    where: DossierMedicalWhereUniqueInput
  }

  /**
   * DossierMedical deleteMany
   */
  export type DossierMedicalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DossierMedicals to delete
     */
    where?: DossierMedicalWhereInput
    /**
     * Limit how many DossierMedicals to delete.
     */
    limit?: number
  }

  /**
   * DossierMedical.utilisateurCreateur
   */
  export type DossierMedical$utilisateurCreateurArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    where?: UtilisateurWhereInput
  }

  /**
   * DossierMedical.fichiersConsultation
   */
  export type DossierMedical$fichiersConsultationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    where?: FichierConsultationWhereInput
    orderBy?: FichierConsultationOrderByWithRelationInput | FichierConsultationOrderByWithRelationInput[]
    cursor?: FichierConsultationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FichierConsultationScalarFieldEnum | FichierConsultationScalarFieldEnum[]
  }

  /**
   * DossierMedical without action
   */
  export type DossierMedicalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DossierMedical
     */
    select?: DossierMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DossierMedical
     */
    omit?: DossierMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DossierMedicalInclude<ExtArgs> | null
  }


  /**
   * Model FichierConsultation
   */

  export type AggregateFichierConsultation = {
    _count: FichierConsultationCountAggregateOutputType | null
    _avg: FichierConsultationAvgAggregateOutputType | null
    _sum: FichierConsultationSumAggregateOutputType | null
    _min: FichierConsultationMinAggregateOutputType | null
    _max: FichierConsultationMaxAggregateOutputType | null
  }

  export type FichierConsultationAvgAggregateOutputType = {
    id: number | null
    dossierId: number | null
    creePar: number | null
  }

  export type FichierConsultationSumAggregateOutputType = {
    id: number | null
    dossierId: number | null
    creePar: number | null
  }

  export type FichierConsultationMinAggregateOutputType = {
    id: number | null
    dossierId: number | null
    motifConsultation: string | null
    diagnostic: string | null
    prescriptions: string | null
    observations: string | null
    typeConsultation: $Enums.TypeConsultationEnum | null
    dateConsultation: Date | null
    creePar: number | null
  }

  export type FichierConsultationMaxAggregateOutputType = {
    id: number | null
    dossierId: number | null
    motifConsultation: string | null
    diagnostic: string | null
    prescriptions: string | null
    observations: string | null
    typeConsultation: $Enums.TypeConsultationEnum | null
    dateConsultation: Date | null
    creePar: number | null
  }

  export type FichierConsultationCountAggregateOutputType = {
    id: number
    dossierId: number
    motifConsultation: number
    diagnostic: number
    prescriptions: number
    observations: number
    typeConsultation: number
    dateConsultation: number
    creePar: number
    _all: number
  }


  export type FichierConsultationAvgAggregateInputType = {
    id?: true
    dossierId?: true
    creePar?: true
  }

  export type FichierConsultationSumAggregateInputType = {
    id?: true
    dossierId?: true
    creePar?: true
  }

  export type FichierConsultationMinAggregateInputType = {
    id?: true
    dossierId?: true
    motifConsultation?: true
    diagnostic?: true
    prescriptions?: true
    observations?: true
    typeConsultation?: true
    dateConsultation?: true
    creePar?: true
  }

  export type FichierConsultationMaxAggregateInputType = {
    id?: true
    dossierId?: true
    motifConsultation?: true
    diagnostic?: true
    prescriptions?: true
    observations?: true
    typeConsultation?: true
    dateConsultation?: true
    creePar?: true
  }

  export type FichierConsultationCountAggregateInputType = {
    id?: true
    dossierId?: true
    motifConsultation?: true
    diagnostic?: true
    prescriptions?: true
    observations?: true
    typeConsultation?: true
    dateConsultation?: true
    creePar?: true
    _all?: true
  }

  export type FichierConsultationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FichierConsultation to aggregate.
     */
    where?: FichierConsultationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FichierConsultations to fetch.
     */
    orderBy?: FichierConsultationOrderByWithRelationInput | FichierConsultationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FichierConsultationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FichierConsultations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FichierConsultations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FichierConsultations
    **/
    _count?: true | FichierConsultationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FichierConsultationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FichierConsultationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FichierConsultationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FichierConsultationMaxAggregateInputType
  }

  export type GetFichierConsultationAggregateType<T extends FichierConsultationAggregateArgs> = {
        [P in keyof T & keyof AggregateFichierConsultation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFichierConsultation[P]>
      : GetScalarType<T[P], AggregateFichierConsultation[P]>
  }




  export type FichierConsultationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FichierConsultationWhereInput
    orderBy?: FichierConsultationOrderByWithAggregationInput | FichierConsultationOrderByWithAggregationInput[]
    by: FichierConsultationScalarFieldEnum[] | FichierConsultationScalarFieldEnum
    having?: FichierConsultationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FichierConsultationCountAggregateInputType | true
    _avg?: FichierConsultationAvgAggregateInputType
    _sum?: FichierConsultationSumAggregateInputType
    _min?: FichierConsultationMinAggregateInputType
    _max?: FichierConsultationMaxAggregateInputType
  }

  export type FichierConsultationGroupByOutputType = {
    id: number
    dossierId: number
    motifConsultation: string
    diagnostic: string | null
    prescriptions: string | null
    observations: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation: Date | null
    creePar: number | null
    _count: FichierConsultationCountAggregateOutputType | null
    _avg: FichierConsultationAvgAggregateOutputType | null
    _sum: FichierConsultationSumAggregateOutputType | null
    _min: FichierConsultationMinAggregateOutputType | null
    _max: FichierConsultationMaxAggregateOutputType | null
  }

  type GetFichierConsultationGroupByPayload<T extends FichierConsultationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FichierConsultationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FichierConsultationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FichierConsultationGroupByOutputType[P]>
            : GetScalarType<T[P], FichierConsultationGroupByOutputType[P]>
        }
      >
    >


  export type FichierConsultationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dossierId?: boolean
    motifConsultation?: boolean
    diagnostic?: boolean
    prescriptions?: boolean
    observations?: boolean
    typeConsultation?: boolean
    dateConsultation?: boolean
    creePar?: boolean
    utilisateurCreateur?: boolean | FichierConsultation$utilisateurCreateurArgs<ExtArgs>
    dossierMedical?: boolean | DossierMedicalDefaultArgs<ExtArgs>
    suivisMedicaux?: boolean | FichierConsultation$suivisMedicauxArgs<ExtArgs>
    _count?: boolean | FichierConsultationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fichierConsultation"]>

  export type FichierConsultationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dossierId?: boolean
    motifConsultation?: boolean
    diagnostic?: boolean
    prescriptions?: boolean
    observations?: boolean
    typeConsultation?: boolean
    dateConsultation?: boolean
    creePar?: boolean
    utilisateurCreateur?: boolean | FichierConsultation$utilisateurCreateurArgs<ExtArgs>
    dossierMedical?: boolean | DossierMedicalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fichierConsultation"]>

  export type FichierConsultationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dossierId?: boolean
    motifConsultation?: boolean
    diagnostic?: boolean
    prescriptions?: boolean
    observations?: boolean
    typeConsultation?: boolean
    dateConsultation?: boolean
    creePar?: boolean
    utilisateurCreateur?: boolean | FichierConsultation$utilisateurCreateurArgs<ExtArgs>
    dossierMedical?: boolean | DossierMedicalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fichierConsultation"]>

  export type FichierConsultationSelectScalar = {
    id?: boolean
    dossierId?: boolean
    motifConsultation?: boolean
    diagnostic?: boolean
    prescriptions?: boolean
    observations?: boolean
    typeConsultation?: boolean
    dateConsultation?: boolean
    creePar?: boolean
  }

  export type FichierConsultationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "dossierId" | "motifConsultation" | "diagnostic" | "prescriptions" | "observations" | "typeConsultation" | "dateConsultation" | "creePar", ExtArgs["result"]["fichierConsultation"]>
  export type FichierConsultationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateurCreateur?: boolean | FichierConsultation$utilisateurCreateurArgs<ExtArgs>
    dossierMedical?: boolean | DossierMedicalDefaultArgs<ExtArgs>
    suivisMedicaux?: boolean | FichierConsultation$suivisMedicauxArgs<ExtArgs>
    _count?: boolean | FichierConsultationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FichierConsultationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateurCreateur?: boolean | FichierConsultation$utilisateurCreateurArgs<ExtArgs>
    dossierMedical?: boolean | DossierMedicalDefaultArgs<ExtArgs>
  }
  export type FichierConsultationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateurCreateur?: boolean | FichierConsultation$utilisateurCreateurArgs<ExtArgs>
    dossierMedical?: boolean | DossierMedicalDefaultArgs<ExtArgs>
  }

  export type $FichierConsultationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FichierConsultation"
    objects: {
      utilisateurCreateur: Prisma.$UtilisateurPayload<ExtArgs> | null
      dossierMedical: Prisma.$DossierMedicalPayload<ExtArgs>
      suivisMedicaux: Prisma.$SuiviMedicalPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      dossierId: number
      motifConsultation: string
      diagnostic: string | null
      prescriptions: string | null
      observations: string | null
      typeConsultation: $Enums.TypeConsultationEnum
      dateConsultation: Date | null
      creePar: number | null
    }, ExtArgs["result"]["fichierConsultation"]>
    composites: {}
  }

  type FichierConsultationGetPayload<S extends boolean | null | undefined | FichierConsultationDefaultArgs> = $Result.GetResult<Prisma.$FichierConsultationPayload, S>

  type FichierConsultationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FichierConsultationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FichierConsultationCountAggregateInputType | true
    }

  export interface FichierConsultationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FichierConsultation'], meta: { name: 'FichierConsultation' } }
    /**
     * Find zero or one FichierConsultation that matches the filter.
     * @param {FichierConsultationFindUniqueArgs} args - Arguments to find a FichierConsultation
     * @example
     * // Get one FichierConsultation
     * const fichierConsultation = await prisma.fichierConsultation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FichierConsultationFindUniqueArgs>(args: SelectSubset<T, FichierConsultationFindUniqueArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FichierConsultation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FichierConsultationFindUniqueOrThrowArgs} args - Arguments to find a FichierConsultation
     * @example
     * // Get one FichierConsultation
     * const fichierConsultation = await prisma.fichierConsultation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FichierConsultationFindUniqueOrThrowArgs>(args: SelectSubset<T, FichierConsultationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FichierConsultation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationFindFirstArgs} args - Arguments to find a FichierConsultation
     * @example
     * // Get one FichierConsultation
     * const fichierConsultation = await prisma.fichierConsultation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FichierConsultationFindFirstArgs>(args?: SelectSubset<T, FichierConsultationFindFirstArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FichierConsultation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationFindFirstOrThrowArgs} args - Arguments to find a FichierConsultation
     * @example
     * // Get one FichierConsultation
     * const fichierConsultation = await prisma.fichierConsultation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FichierConsultationFindFirstOrThrowArgs>(args?: SelectSubset<T, FichierConsultationFindFirstOrThrowArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FichierConsultations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FichierConsultations
     * const fichierConsultations = await prisma.fichierConsultation.findMany()
     * 
     * // Get first 10 FichierConsultations
     * const fichierConsultations = await prisma.fichierConsultation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fichierConsultationWithIdOnly = await prisma.fichierConsultation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FichierConsultationFindManyArgs>(args?: SelectSubset<T, FichierConsultationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FichierConsultation.
     * @param {FichierConsultationCreateArgs} args - Arguments to create a FichierConsultation.
     * @example
     * // Create one FichierConsultation
     * const FichierConsultation = await prisma.fichierConsultation.create({
     *   data: {
     *     // ... data to create a FichierConsultation
     *   }
     * })
     * 
     */
    create<T extends FichierConsultationCreateArgs>(args: SelectSubset<T, FichierConsultationCreateArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FichierConsultations.
     * @param {FichierConsultationCreateManyArgs} args - Arguments to create many FichierConsultations.
     * @example
     * // Create many FichierConsultations
     * const fichierConsultation = await prisma.fichierConsultation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FichierConsultationCreateManyArgs>(args?: SelectSubset<T, FichierConsultationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FichierConsultations and returns the data saved in the database.
     * @param {FichierConsultationCreateManyAndReturnArgs} args - Arguments to create many FichierConsultations.
     * @example
     * // Create many FichierConsultations
     * const fichierConsultation = await prisma.fichierConsultation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FichierConsultations and only return the `id`
     * const fichierConsultationWithIdOnly = await prisma.fichierConsultation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FichierConsultationCreateManyAndReturnArgs>(args?: SelectSubset<T, FichierConsultationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FichierConsultation.
     * @param {FichierConsultationDeleteArgs} args - Arguments to delete one FichierConsultation.
     * @example
     * // Delete one FichierConsultation
     * const FichierConsultation = await prisma.fichierConsultation.delete({
     *   where: {
     *     // ... filter to delete one FichierConsultation
     *   }
     * })
     * 
     */
    delete<T extends FichierConsultationDeleteArgs>(args: SelectSubset<T, FichierConsultationDeleteArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FichierConsultation.
     * @param {FichierConsultationUpdateArgs} args - Arguments to update one FichierConsultation.
     * @example
     * // Update one FichierConsultation
     * const fichierConsultation = await prisma.fichierConsultation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FichierConsultationUpdateArgs>(args: SelectSubset<T, FichierConsultationUpdateArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FichierConsultations.
     * @param {FichierConsultationDeleteManyArgs} args - Arguments to filter FichierConsultations to delete.
     * @example
     * // Delete a few FichierConsultations
     * const { count } = await prisma.fichierConsultation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FichierConsultationDeleteManyArgs>(args?: SelectSubset<T, FichierConsultationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FichierConsultations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FichierConsultations
     * const fichierConsultation = await prisma.fichierConsultation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FichierConsultationUpdateManyArgs>(args: SelectSubset<T, FichierConsultationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FichierConsultations and returns the data updated in the database.
     * @param {FichierConsultationUpdateManyAndReturnArgs} args - Arguments to update many FichierConsultations.
     * @example
     * // Update many FichierConsultations
     * const fichierConsultation = await prisma.fichierConsultation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FichierConsultations and only return the `id`
     * const fichierConsultationWithIdOnly = await prisma.fichierConsultation.updateManyAndReturn({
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
    updateManyAndReturn<T extends FichierConsultationUpdateManyAndReturnArgs>(args: SelectSubset<T, FichierConsultationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FichierConsultation.
     * @param {FichierConsultationUpsertArgs} args - Arguments to update or create a FichierConsultation.
     * @example
     * // Update or create a FichierConsultation
     * const fichierConsultation = await prisma.fichierConsultation.upsert({
     *   create: {
     *     // ... data to create a FichierConsultation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FichierConsultation we want to update
     *   }
     * })
     */
    upsert<T extends FichierConsultationUpsertArgs>(args: SelectSubset<T, FichierConsultationUpsertArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FichierConsultations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationCountArgs} args - Arguments to filter FichierConsultations to count.
     * @example
     * // Count the number of FichierConsultations
     * const count = await prisma.fichierConsultation.count({
     *   where: {
     *     // ... the filter for the FichierConsultations we want to count
     *   }
     * })
    **/
    count<T extends FichierConsultationCountArgs>(
      args?: Subset<T, FichierConsultationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FichierConsultationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FichierConsultation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FichierConsultationAggregateArgs>(args: Subset<T, FichierConsultationAggregateArgs>): Prisma.PrismaPromise<GetFichierConsultationAggregateType<T>>

    /**
     * Group by FichierConsultation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichierConsultationGroupByArgs} args - Group by arguments.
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
      T extends FichierConsultationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FichierConsultationGroupByArgs['orderBy'] }
        : { orderBy?: FichierConsultationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FichierConsultationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFichierConsultationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FichierConsultation model
   */
  readonly fields: FichierConsultationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FichierConsultation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FichierConsultationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateurCreateur<T extends FichierConsultation$utilisateurCreateurArgs<ExtArgs> = {}>(args?: Subset<T, FichierConsultation$utilisateurCreateurArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    dossierMedical<T extends DossierMedicalDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DossierMedicalDefaultArgs<ExtArgs>>): Prisma__DossierMedicalClient<$Result.GetResult<Prisma.$DossierMedicalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    suivisMedicaux<T extends FichierConsultation$suivisMedicauxArgs<ExtArgs> = {}>(args?: Subset<T, FichierConsultation$suivisMedicauxArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the FichierConsultation model
   */
  interface FichierConsultationFieldRefs {
    readonly id: FieldRef<"FichierConsultation", 'Int'>
    readonly dossierId: FieldRef<"FichierConsultation", 'Int'>
    readonly motifConsultation: FieldRef<"FichierConsultation", 'String'>
    readonly diagnostic: FieldRef<"FichierConsultation", 'String'>
    readonly prescriptions: FieldRef<"FichierConsultation", 'String'>
    readonly observations: FieldRef<"FichierConsultation", 'String'>
    readonly typeConsultation: FieldRef<"FichierConsultation", 'TypeConsultationEnum'>
    readonly dateConsultation: FieldRef<"FichierConsultation", 'DateTime'>
    readonly creePar: FieldRef<"FichierConsultation", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * FichierConsultation findUnique
   */
  export type FichierConsultationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * Filter, which FichierConsultation to fetch.
     */
    where: FichierConsultationWhereUniqueInput
  }

  /**
   * FichierConsultation findUniqueOrThrow
   */
  export type FichierConsultationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * Filter, which FichierConsultation to fetch.
     */
    where: FichierConsultationWhereUniqueInput
  }

  /**
   * FichierConsultation findFirst
   */
  export type FichierConsultationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * Filter, which FichierConsultation to fetch.
     */
    where?: FichierConsultationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FichierConsultations to fetch.
     */
    orderBy?: FichierConsultationOrderByWithRelationInput | FichierConsultationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FichierConsultations.
     */
    cursor?: FichierConsultationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FichierConsultations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FichierConsultations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FichierConsultations.
     */
    distinct?: FichierConsultationScalarFieldEnum | FichierConsultationScalarFieldEnum[]
  }

  /**
   * FichierConsultation findFirstOrThrow
   */
  export type FichierConsultationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * Filter, which FichierConsultation to fetch.
     */
    where?: FichierConsultationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FichierConsultations to fetch.
     */
    orderBy?: FichierConsultationOrderByWithRelationInput | FichierConsultationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FichierConsultations.
     */
    cursor?: FichierConsultationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FichierConsultations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FichierConsultations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FichierConsultations.
     */
    distinct?: FichierConsultationScalarFieldEnum | FichierConsultationScalarFieldEnum[]
  }

  /**
   * FichierConsultation findMany
   */
  export type FichierConsultationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * Filter, which FichierConsultations to fetch.
     */
    where?: FichierConsultationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FichierConsultations to fetch.
     */
    orderBy?: FichierConsultationOrderByWithRelationInput | FichierConsultationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FichierConsultations.
     */
    cursor?: FichierConsultationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FichierConsultations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FichierConsultations.
     */
    skip?: number
    distinct?: FichierConsultationScalarFieldEnum | FichierConsultationScalarFieldEnum[]
  }

  /**
   * FichierConsultation create
   */
  export type FichierConsultationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * The data needed to create a FichierConsultation.
     */
    data: XOR<FichierConsultationCreateInput, FichierConsultationUncheckedCreateInput>
  }

  /**
   * FichierConsultation createMany
   */
  export type FichierConsultationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FichierConsultations.
     */
    data: FichierConsultationCreateManyInput | FichierConsultationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FichierConsultation createManyAndReturn
   */
  export type FichierConsultationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * The data used to create many FichierConsultations.
     */
    data: FichierConsultationCreateManyInput | FichierConsultationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FichierConsultation update
   */
  export type FichierConsultationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * The data needed to update a FichierConsultation.
     */
    data: XOR<FichierConsultationUpdateInput, FichierConsultationUncheckedUpdateInput>
    /**
     * Choose, which FichierConsultation to update.
     */
    where: FichierConsultationWhereUniqueInput
  }

  /**
   * FichierConsultation updateMany
   */
  export type FichierConsultationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FichierConsultations.
     */
    data: XOR<FichierConsultationUpdateManyMutationInput, FichierConsultationUncheckedUpdateManyInput>
    /**
     * Filter which FichierConsultations to update
     */
    where?: FichierConsultationWhereInput
    /**
     * Limit how many FichierConsultations to update.
     */
    limit?: number
  }

  /**
   * FichierConsultation updateManyAndReturn
   */
  export type FichierConsultationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * The data used to update FichierConsultations.
     */
    data: XOR<FichierConsultationUpdateManyMutationInput, FichierConsultationUncheckedUpdateManyInput>
    /**
     * Filter which FichierConsultations to update
     */
    where?: FichierConsultationWhereInput
    /**
     * Limit how many FichierConsultations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FichierConsultation upsert
   */
  export type FichierConsultationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * The filter to search for the FichierConsultation to update in case it exists.
     */
    where: FichierConsultationWhereUniqueInput
    /**
     * In case the FichierConsultation found by the `where` argument doesn't exist, create a new FichierConsultation with this data.
     */
    create: XOR<FichierConsultationCreateInput, FichierConsultationUncheckedCreateInput>
    /**
     * In case the FichierConsultation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FichierConsultationUpdateInput, FichierConsultationUncheckedUpdateInput>
  }

  /**
   * FichierConsultation delete
   */
  export type FichierConsultationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
    /**
     * Filter which FichierConsultation to delete.
     */
    where: FichierConsultationWhereUniqueInput
  }

  /**
   * FichierConsultation deleteMany
   */
  export type FichierConsultationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FichierConsultations to delete
     */
    where?: FichierConsultationWhereInput
    /**
     * Limit how many FichierConsultations to delete.
     */
    limit?: number
  }

  /**
   * FichierConsultation.utilisateurCreateur
   */
  export type FichierConsultation$utilisateurCreateurArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    where?: UtilisateurWhereInput
  }

  /**
   * FichierConsultation.suivisMedicaux
   */
  export type FichierConsultation$suivisMedicauxArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    where?: SuiviMedicalWhereInput
    orderBy?: SuiviMedicalOrderByWithRelationInput | SuiviMedicalOrderByWithRelationInput[]
    cursor?: SuiviMedicalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SuiviMedicalScalarFieldEnum | SuiviMedicalScalarFieldEnum[]
  }

  /**
   * FichierConsultation without action
   */
  export type FichierConsultationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichierConsultation
     */
    select?: FichierConsultationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FichierConsultation
     */
    omit?: FichierConsultationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FichierConsultationInclude<ExtArgs> | null
  }


  /**
   * Model SuiviMedical
   */

  export type AggregateSuiviMedical = {
    _count: SuiviMedicalCountAggregateOutputType | null
    _avg: SuiviMedicalAvgAggregateOutputType | null
    _sum: SuiviMedicalSumAggregateOutputType | null
    _min: SuiviMedicalMinAggregateOutputType | null
    _max: SuiviMedicalMaxAggregateOutputType | null
  }

  export type SuiviMedicalAvgAggregateOutputType = {
    id: number | null
    fichierConsultationId: number | null
  }

  export type SuiviMedicalSumAggregateOutputType = {
    id: number | null
    fichierConsultationId: number | null
  }

  export type SuiviMedicalMinAggregateOutputType = {
    id: number | null
    fichierConsultationId: number | null
    typeSuivi: $Enums.TypeSuiviEnum | null
    details: string | null
    dateSuivi: Date | null
  }

  export type SuiviMedicalMaxAggregateOutputType = {
    id: number | null
    fichierConsultationId: number | null
    typeSuivi: $Enums.TypeSuiviEnum | null
    details: string | null
    dateSuivi: Date | null
  }

  export type SuiviMedicalCountAggregateOutputType = {
    id: number
    fichierConsultationId: number
    typeSuivi: number
    details: number
    dateSuivi: number
    _all: number
  }


  export type SuiviMedicalAvgAggregateInputType = {
    id?: true
    fichierConsultationId?: true
  }

  export type SuiviMedicalSumAggregateInputType = {
    id?: true
    fichierConsultationId?: true
  }

  export type SuiviMedicalMinAggregateInputType = {
    id?: true
    fichierConsultationId?: true
    typeSuivi?: true
    details?: true
    dateSuivi?: true
  }

  export type SuiviMedicalMaxAggregateInputType = {
    id?: true
    fichierConsultationId?: true
    typeSuivi?: true
    details?: true
    dateSuivi?: true
  }

  export type SuiviMedicalCountAggregateInputType = {
    id?: true
    fichierConsultationId?: true
    typeSuivi?: true
    details?: true
    dateSuivi?: true
    _all?: true
  }

  export type SuiviMedicalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SuiviMedical to aggregate.
     */
    where?: SuiviMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SuiviMedicals to fetch.
     */
    orderBy?: SuiviMedicalOrderByWithRelationInput | SuiviMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SuiviMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SuiviMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SuiviMedicals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SuiviMedicals
    **/
    _count?: true | SuiviMedicalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SuiviMedicalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SuiviMedicalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SuiviMedicalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SuiviMedicalMaxAggregateInputType
  }

  export type GetSuiviMedicalAggregateType<T extends SuiviMedicalAggregateArgs> = {
        [P in keyof T & keyof AggregateSuiviMedical]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSuiviMedical[P]>
      : GetScalarType<T[P], AggregateSuiviMedical[P]>
  }




  export type SuiviMedicalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SuiviMedicalWhereInput
    orderBy?: SuiviMedicalOrderByWithAggregationInput | SuiviMedicalOrderByWithAggregationInput[]
    by: SuiviMedicalScalarFieldEnum[] | SuiviMedicalScalarFieldEnum
    having?: SuiviMedicalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SuiviMedicalCountAggregateInputType | true
    _avg?: SuiviMedicalAvgAggregateInputType
    _sum?: SuiviMedicalSumAggregateInputType
    _min?: SuiviMedicalMinAggregateInputType
    _max?: SuiviMedicalMaxAggregateInputType
  }

  export type SuiviMedicalGroupByOutputType = {
    id: number
    fichierConsultationId: number
    typeSuivi: $Enums.TypeSuiviEnum
    details: string | null
    dateSuivi: Date
    _count: SuiviMedicalCountAggregateOutputType | null
    _avg: SuiviMedicalAvgAggregateOutputType | null
    _sum: SuiviMedicalSumAggregateOutputType | null
    _min: SuiviMedicalMinAggregateOutputType | null
    _max: SuiviMedicalMaxAggregateOutputType | null
  }

  type GetSuiviMedicalGroupByPayload<T extends SuiviMedicalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SuiviMedicalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SuiviMedicalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SuiviMedicalGroupByOutputType[P]>
            : GetScalarType<T[P], SuiviMedicalGroupByOutputType[P]>
        }
      >
    >


  export type SuiviMedicalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fichierConsultationId?: boolean
    typeSuivi?: boolean
    details?: boolean
    dateSuivi?: boolean
    fichierConsultation?: boolean | FichierConsultationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["suiviMedical"]>

  export type SuiviMedicalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fichierConsultationId?: boolean
    typeSuivi?: boolean
    details?: boolean
    dateSuivi?: boolean
    fichierConsultation?: boolean | FichierConsultationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["suiviMedical"]>

  export type SuiviMedicalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fichierConsultationId?: boolean
    typeSuivi?: boolean
    details?: boolean
    dateSuivi?: boolean
    fichierConsultation?: boolean | FichierConsultationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["suiviMedical"]>

  export type SuiviMedicalSelectScalar = {
    id?: boolean
    fichierConsultationId?: boolean
    typeSuivi?: boolean
    details?: boolean
    dateSuivi?: boolean
  }

  export type SuiviMedicalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fichierConsultationId" | "typeSuivi" | "details" | "dateSuivi", ExtArgs["result"]["suiviMedical"]>
  export type SuiviMedicalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fichierConsultation?: boolean | FichierConsultationDefaultArgs<ExtArgs>
  }
  export type SuiviMedicalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fichierConsultation?: boolean | FichierConsultationDefaultArgs<ExtArgs>
  }
  export type SuiviMedicalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fichierConsultation?: boolean | FichierConsultationDefaultArgs<ExtArgs>
  }

  export type $SuiviMedicalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SuiviMedical"
    objects: {
      fichierConsultation: Prisma.$FichierConsultationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fichierConsultationId: number
      typeSuivi: $Enums.TypeSuiviEnum
      details: string | null
      dateSuivi: Date
    }, ExtArgs["result"]["suiviMedical"]>
    composites: {}
  }

  type SuiviMedicalGetPayload<S extends boolean | null | undefined | SuiviMedicalDefaultArgs> = $Result.GetResult<Prisma.$SuiviMedicalPayload, S>

  type SuiviMedicalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SuiviMedicalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SuiviMedicalCountAggregateInputType | true
    }

  export interface SuiviMedicalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SuiviMedical'], meta: { name: 'SuiviMedical' } }
    /**
     * Find zero or one SuiviMedical that matches the filter.
     * @param {SuiviMedicalFindUniqueArgs} args - Arguments to find a SuiviMedical
     * @example
     * // Get one SuiviMedical
     * const suiviMedical = await prisma.suiviMedical.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SuiviMedicalFindUniqueArgs>(args: SelectSubset<T, SuiviMedicalFindUniqueArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SuiviMedical that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SuiviMedicalFindUniqueOrThrowArgs} args - Arguments to find a SuiviMedical
     * @example
     * // Get one SuiviMedical
     * const suiviMedical = await prisma.suiviMedical.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SuiviMedicalFindUniqueOrThrowArgs>(args: SelectSubset<T, SuiviMedicalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SuiviMedical that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalFindFirstArgs} args - Arguments to find a SuiviMedical
     * @example
     * // Get one SuiviMedical
     * const suiviMedical = await prisma.suiviMedical.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SuiviMedicalFindFirstArgs>(args?: SelectSubset<T, SuiviMedicalFindFirstArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SuiviMedical that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalFindFirstOrThrowArgs} args - Arguments to find a SuiviMedical
     * @example
     * // Get one SuiviMedical
     * const suiviMedical = await prisma.suiviMedical.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SuiviMedicalFindFirstOrThrowArgs>(args?: SelectSubset<T, SuiviMedicalFindFirstOrThrowArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SuiviMedicals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SuiviMedicals
     * const suiviMedicals = await prisma.suiviMedical.findMany()
     * 
     * // Get first 10 SuiviMedicals
     * const suiviMedicals = await prisma.suiviMedical.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const suiviMedicalWithIdOnly = await prisma.suiviMedical.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SuiviMedicalFindManyArgs>(args?: SelectSubset<T, SuiviMedicalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SuiviMedical.
     * @param {SuiviMedicalCreateArgs} args - Arguments to create a SuiviMedical.
     * @example
     * // Create one SuiviMedical
     * const SuiviMedical = await prisma.suiviMedical.create({
     *   data: {
     *     // ... data to create a SuiviMedical
     *   }
     * })
     * 
     */
    create<T extends SuiviMedicalCreateArgs>(args: SelectSubset<T, SuiviMedicalCreateArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SuiviMedicals.
     * @param {SuiviMedicalCreateManyArgs} args - Arguments to create many SuiviMedicals.
     * @example
     * // Create many SuiviMedicals
     * const suiviMedical = await prisma.suiviMedical.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SuiviMedicalCreateManyArgs>(args?: SelectSubset<T, SuiviMedicalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SuiviMedicals and returns the data saved in the database.
     * @param {SuiviMedicalCreateManyAndReturnArgs} args - Arguments to create many SuiviMedicals.
     * @example
     * // Create many SuiviMedicals
     * const suiviMedical = await prisma.suiviMedical.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SuiviMedicals and only return the `id`
     * const suiviMedicalWithIdOnly = await prisma.suiviMedical.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SuiviMedicalCreateManyAndReturnArgs>(args?: SelectSubset<T, SuiviMedicalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SuiviMedical.
     * @param {SuiviMedicalDeleteArgs} args - Arguments to delete one SuiviMedical.
     * @example
     * // Delete one SuiviMedical
     * const SuiviMedical = await prisma.suiviMedical.delete({
     *   where: {
     *     // ... filter to delete one SuiviMedical
     *   }
     * })
     * 
     */
    delete<T extends SuiviMedicalDeleteArgs>(args: SelectSubset<T, SuiviMedicalDeleteArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SuiviMedical.
     * @param {SuiviMedicalUpdateArgs} args - Arguments to update one SuiviMedical.
     * @example
     * // Update one SuiviMedical
     * const suiviMedical = await prisma.suiviMedical.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SuiviMedicalUpdateArgs>(args: SelectSubset<T, SuiviMedicalUpdateArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SuiviMedicals.
     * @param {SuiviMedicalDeleteManyArgs} args - Arguments to filter SuiviMedicals to delete.
     * @example
     * // Delete a few SuiviMedicals
     * const { count } = await prisma.suiviMedical.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SuiviMedicalDeleteManyArgs>(args?: SelectSubset<T, SuiviMedicalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SuiviMedicals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SuiviMedicals
     * const suiviMedical = await prisma.suiviMedical.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SuiviMedicalUpdateManyArgs>(args: SelectSubset<T, SuiviMedicalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SuiviMedicals and returns the data updated in the database.
     * @param {SuiviMedicalUpdateManyAndReturnArgs} args - Arguments to update many SuiviMedicals.
     * @example
     * // Update many SuiviMedicals
     * const suiviMedical = await prisma.suiviMedical.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SuiviMedicals and only return the `id`
     * const suiviMedicalWithIdOnly = await prisma.suiviMedical.updateManyAndReturn({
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
    updateManyAndReturn<T extends SuiviMedicalUpdateManyAndReturnArgs>(args: SelectSubset<T, SuiviMedicalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SuiviMedical.
     * @param {SuiviMedicalUpsertArgs} args - Arguments to update or create a SuiviMedical.
     * @example
     * // Update or create a SuiviMedical
     * const suiviMedical = await prisma.suiviMedical.upsert({
     *   create: {
     *     // ... data to create a SuiviMedical
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SuiviMedical we want to update
     *   }
     * })
     */
    upsert<T extends SuiviMedicalUpsertArgs>(args: SelectSubset<T, SuiviMedicalUpsertArgs<ExtArgs>>): Prisma__SuiviMedicalClient<$Result.GetResult<Prisma.$SuiviMedicalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SuiviMedicals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalCountArgs} args - Arguments to filter SuiviMedicals to count.
     * @example
     * // Count the number of SuiviMedicals
     * const count = await prisma.suiviMedical.count({
     *   where: {
     *     // ... the filter for the SuiviMedicals we want to count
     *   }
     * })
    **/
    count<T extends SuiviMedicalCountArgs>(
      args?: Subset<T, SuiviMedicalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SuiviMedicalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SuiviMedical.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SuiviMedicalAggregateArgs>(args: Subset<T, SuiviMedicalAggregateArgs>): Prisma.PrismaPromise<GetSuiviMedicalAggregateType<T>>

    /**
     * Group by SuiviMedical.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuiviMedicalGroupByArgs} args - Group by arguments.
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
      T extends SuiviMedicalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SuiviMedicalGroupByArgs['orderBy'] }
        : { orderBy?: SuiviMedicalGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SuiviMedicalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSuiviMedicalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SuiviMedical model
   */
  readonly fields: SuiviMedicalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SuiviMedical.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SuiviMedicalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fichierConsultation<T extends FichierConsultationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FichierConsultationDefaultArgs<ExtArgs>>): Prisma__FichierConsultationClient<$Result.GetResult<Prisma.$FichierConsultationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SuiviMedical model
   */
  interface SuiviMedicalFieldRefs {
    readonly id: FieldRef<"SuiviMedical", 'Int'>
    readonly fichierConsultationId: FieldRef<"SuiviMedical", 'Int'>
    readonly typeSuivi: FieldRef<"SuiviMedical", 'TypeSuiviEnum'>
    readonly details: FieldRef<"SuiviMedical", 'String'>
    readonly dateSuivi: FieldRef<"SuiviMedical", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SuiviMedical findUnique
   */
  export type SuiviMedicalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * Filter, which SuiviMedical to fetch.
     */
    where: SuiviMedicalWhereUniqueInput
  }

  /**
   * SuiviMedical findUniqueOrThrow
   */
  export type SuiviMedicalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * Filter, which SuiviMedical to fetch.
     */
    where: SuiviMedicalWhereUniqueInput
  }

  /**
   * SuiviMedical findFirst
   */
  export type SuiviMedicalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * Filter, which SuiviMedical to fetch.
     */
    where?: SuiviMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SuiviMedicals to fetch.
     */
    orderBy?: SuiviMedicalOrderByWithRelationInput | SuiviMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SuiviMedicals.
     */
    cursor?: SuiviMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SuiviMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SuiviMedicals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SuiviMedicals.
     */
    distinct?: SuiviMedicalScalarFieldEnum | SuiviMedicalScalarFieldEnum[]
  }

  /**
   * SuiviMedical findFirstOrThrow
   */
  export type SuiviMedicalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * Filter, which SuiviMedical to fetch.
     */
    where?: SuiviMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SuiviMedicals to fetch.
     */
    orderBy?: SuiviMedicalOrderByWithRelationInput | SuiviMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SuiviMedicals.
     */
    cursor?: SuiviMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SuiviMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SuiviMedicals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SuiviMedicals.
     */
    distinct?: SuiviMedicalScalarFieldEnum | SuiviMedicalScalarFieldEnum[]
  }

  /**
   * SuiviMedical findMany
   */
  export type SuiviMedicalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * Filter, which SuiviMedicals to fetch.
     */
    where?: SuiviMedicalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SuiviMedicals to fetch.
     */
    orderBy?: SuiviMedicalOrderByWithRelationInput | SuiviMedicalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SuiviMedicals.
     */
    cursor?: SuiviMedicalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SuiviMedicals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SuiviMedicals.
     */
    skip?: number
    distinct?: SuiviMedicalScalarFieldEnum | SuiviMedicalScalarFieldEnum[]
  }

  /**
   * SuiviMedical create
   */
  export type SuiviMedicalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * The data needed to create a SuiviMedical.
     */
    data: XOR<SuiviMedicalCreateInput, SuiviMedicalUncheckedCreateInput>
  }

  /**
   * SuiviMedical createMany
   */
  export type SuiviMedicalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SuiviMedicals.
     */
    data: SuiviMedicalCreateManyInput | SuiviMedicalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SuiviMedical createManyAndReturn
   */
  export type SuiviMedicalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * The data used to create many SuiviMedicals.
     */
    data: SuiviMedicalCreateManyInput | SuiviMedicalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SuiviMedical update
   */
  export type SuiviMedicalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * The data needed to update a SuiviMedical.
     */
    data: XOR<SuiviMedicalUpdateInput, SuiviMedicalUncheckedUpdateInput>
    /**
     * Choose, which SuiviMedical to update.
     */
    where: SuiviMedicalWhereUniqueInput
  }

  /**
   * SuiviMedical updateMany
   */
  export type SuiviMedicalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SuiviMedicals.
     */
    data: XOR<SuiviMedicalUpdateManyMutationInput, SuiviMedicalUncheckedUpdateManyInput>
    /**
     * Filter which SuiviMedicals to update
     */
    where?: SuiviMedicalWhereInput
    /**
     * Limit how many SuiviMedicals to update.
     */
    limit?: number
  }

  /**
   * SuiviMedical updateManyAndReturn
   */
  export type SuiviMedicalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * The data used to update SuiviMedicals.
     */
    data: XOR<SuiviMedicalUpdateManyMutationInput, SuiviMedicalUncheckedUpdateManyInput>
    /**
     * Filter which SuiviMedicals to update
     */
    where?: SuiviMedicalWhereInput
    /**
     * Limit how many SuiviMedicals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SuiviMedical upsert
   */
  export type SuiviMedicalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * The filter to search for the SuiviMedical to update in case it exists.
     */
    where: SuiviMedicalWhereUniqueInput
    /**
     * In case the SuiviMedical found by the `where` argument doesn't exist, create a new SuiviMedical with this data.
     */
    create: XOR<SuiviMedicalCreateInput, SuiviMedicalUncheckedCreateInput>
    /**
     * In case the SuiviMedical was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SuiviMedicalUpdateInput, SuiviMedicalUncheckedUpdateInput>
  }

  /**
   * SuiviMedical delete
   */
  export type SuiviMedicalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
    /**
     * Filter which SuiviMedical to delete.
     */
    where: SuiviMedicalWhereUniqueInput
  }

  /**
   * SuiviMedical deleteMany
   */
  export type SuiviMedicalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SuiviMedicals to delete
     */
    where?: SuiviMedicalWhereInput
    /**
     * Limit how many SuiviMedicals to delete.
     */
    limit?: number
  }

  /**
   * SuiviMedical without action
   */
  export type SuiviMedicalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuiviMedical
     */
    select?: SuiviMedicalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SuiviMedical
     */
    omit?: SuiviMedicalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SuiviMedicalInclude<ExtArgs> | null
  }


  /**
   * Model Garde
   */

  export type AggregateGarde = {
    _count: GardeCountAggregateOutputType | null
    _avg: GardeAvgAggregateOutputType | null
    _sum: GardeSumAggregateOutputType | null
    _min: GardeMinAggregateOutputType | null
    _max: GardeMaxAggregateOutputType | null
  }

  export type GardeAvgAggregateOutputType = {
    id: number | null
    medecinId: number | null
  }

  export type GardeSumAggregateOutputType = {
    id: number | null
    medecinId: number | null
  }

  export type GardeMinAggregateOutputType = {
    id: number | null
    medecinId: number | null
    dateDebut: Date | null
    dateFin: Date | null
    typeGarde: $Enums.TypeGardeEnum | null
  }

  export type GardeMaxAggregateOutputType = {
    id: number | null
    medecinId: number | null
    dateDebut: Date | null
    dateFin: Date | null
    typeGarde: $Enums.TypeGardeEnum | null
  }

  export type GardeCountAggregateOutputType = {
    id: number
    medecinId: number
    dateDebut: number
    dateFin: number
    typeGarde: number
    _all: number
  }


  export type GardeAvgAggregateInputType = {
    id?: true
    medecinId?: true
  }

  export type GardeSumAggregateInputType = {
    id?: true
    medecinId?: true
  }

  export type GardeMinAggregateInputType = {
    id?: true
    medecinId?: true
    dateDebut?: true
    dateFin?: true
    typeGarde?: true
  }

  export type GardeMaxAggregateInputType = {
    id?: true
    medecinId?: true
    dateDebut?: true
    dateFin?: true
    typeGarde?: true
  }

  export type GardeCountAggregateInputType = {
    id?: true
    medecinId?: true
    dateDebut?: true
    dateFin?: true
    typeGarde?: true
    _all?: true
  }

  export type GardeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Garde to aggregate.
     */
    where?: GardeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gardes to fetch.
     */
    orderBy?: GardeOrderByWithRelationInput | GardeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GardeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gardes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gardes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Gardes
    **/
    _count?: true | GardeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GardeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GardeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GardeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GardeMaxAggregateInputType
  }

  export type GetGardeAggregateType<T extends GardeAggregateArgs> = {
        [P in keyof T & keyof AggregateGarde]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGarde[P]>
      : GetScalarType<T[P], AggregateGarde[P]>
  }




  export type GardeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GardeWhereInput
    orderBy?: GardeOrderByWithAggregationInput | GardeOrderByWithAggregationInput[]
    by: GardeScalarFieldEnum[] | GardeScalarFieldEnum
    having?: GardeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GardeCountAggregateInputType | true
    _avg?: GardeAvgAggregateInputType
    _sum?: GardeSumAggregateInputType
    _min?: GardeMinAggregateInputType
    _max?: GardeMaxAggregateInputType
  }

  export type GardeGroupByOutputType = {
    id: number
    medecinId: number
    dateDebut: Date
    dateFin: Date
    typeGarde: $Enums.TypeGardeEnum
    _count: GardeCountAggregateOutputType | null
    _avg: GardeAvgAggregateOutputType | null
    _sum: GardeSumAggregateOutputType | null
    _min: GardeMinAggregateOutputType | null
    _max: GardeMaxAggregateOutputType | null
  }

  type GetGardeGroupByPayload<T extends GardeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GardeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GardeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GardeGroupByOutputType[P]>
            : GetScalarType<T[P], GardeGroupByOutputType[P]>
        }
      >
    >


  export type GardeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    medecinId?: boolean
    dateDebut?: boolean
    dateFin?: boolean
    typeGarde?: boolean
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["garde"]>

  export type GardeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    medecinId?: boolean
    dateDebut?: boolean
    dateFin?: boolean
    typeGarde?: boolean
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["garde"]>

  export type GardeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    medecinId?: boolean
    dateDebut?: boolean
    dateFin?: boolean
    typeGarde?: boolean
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["garde"]>

  export type GardeSelectScalar = {
    id?: boolean
    medecinId?: boolean
    dateDebut?: boolean
    dateFin?: boolean
    typeGarde?: boolean
  }

  export type GardeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "medecinId" | "dateDebut" | "dateFin" | "typeGarde", ExtArgs["result"]["garde"]>
  export type GardeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type GardeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type GardeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $GardePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Garde"
    objects: {
      medecin: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      medecinId: number
      dateDebut: Date
      dateFin: Date
      typeGarde: $Enums.TypeGardeEnum
    }, ExtArgs["result"]["garde"]>
    composites: {}
  }

  type GardeGetPayload<S extends boolean | null | undefined | GardeDefaultArgs> = $Result.GetResult<Prisma.$GardePayload, S>

  type GardeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GardeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GardeCountAggregateInputType | true
    }

  export interface GardeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Garde'], meta: { name: 'Garde' } }
    /**
     * Find zero or one Garde that matches the filter.
     * @param {GardeFindUniqueArgs} args - Arguments to find a Garde
     * @example
     * // Get one Garde
     * const garde = await prisma.garde.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GardeFindUniqueArgs>(args: SelectSubset<T, GardeFindUniqueArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Garde that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GardeFindUniqueOrThrowArgs} args - Arguments to find a Garde
     * @example
     * // Get one Garde
     * const garde = await prisma.garde.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GardeFindUniqueOrThrowArgs>(args: SelectSubset<T, GardeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Garde that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeFindFirstArgs} args - Arguments to find a Garde
     * @example
     * // Get one Garde
     * const garde = await prisma.garde.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GardeFindFirstArgs>(args?: SelectSubset<T, GardeFindFirstArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Garde that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeFindFirstOrThrowArgs} args - Arguments to find a Garde
     * @example
     * // Get one Garde
     * const garde = await prisma.garde.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GardeFindFirstOrThrowArgs>(args?: SelectSubset<T, GardeFindFirstOrThrowArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Gardes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Gardes
     * const gardes = await prisma.garde.findMany()
     * 
     * // Get first 10 Gardes
     * const gardes = await prisma.garde.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gardeWithIdOnly = await prisma.garde.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GardeFindManyArgs>(args?: SelectSubset<T, GardeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Garde.
     * @param {GardeCreateArgs} args - Arguments to create a Garde.
     * @example
     * // Create one Garde
     * const Garde = await prisma.garde.create({
     *   data: {
     *     // ... data to create a Garde
     *   }
     * })
     * 
     */
    create<T extends GardeCreateArgs>(args: SelectSubset<T, GardeCreateArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Gardes.
     * @param {GardeCreateManyArgs} args - Arguments to create many Gardes.
     * @example
     * // Create many Gardes
     * const garde = await prisma.garde.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GardeCreateManyArgs>(args?: SelectSubset<T, GardeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Gardes and returns the data saved in the database.
     * @param {GardeCreateManyAndReturnArgs} args - Arguments to create many Gardes.
     * @example
     * // Create many Gardes
     * const garde = await prisma.garde.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Gardes and only return the `id`
     * const gardeWithIdOnly = await prisma.garde.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GardeCreateManyAndReturnArgs>(args?: SelectSubset<T, GardeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Garde.
     * @param {GardeDeleteArgs} args - Arguments to delete one Garde.
     * @example
     * // Delete one Garde
     * const Garde = await prisma.garde.delete({
     *   where: {
     *     // ... filter to delete one Garde
     *   }
     * })
     * 
     */
    delete<T extends GardeDeleteArgs>(args: SelectSubset<T, GardeDeleteArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Garde.
     * @param {GardeUpdateArgs} args - Arguments to update one Garde.
     * @example
     * // Update one Garde
     * const garde = await prisma.garde.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GardeUpdateArgs>(args: SelectSubset<T, GardeUpdateArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Gardes.
     * @param {GardeDeleteManyArgs} args - Arguments to filter Gardes to delete.
     * @example
     * // Delete a few Gardes
     * const { count } = await prisma.garde.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GardeDeleteManyArgs>(args?: SelectSubset<T, GardeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Gardes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Gardes
     * const garde = await prisma.garde.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GardeUpdateManyArgs>(args: SelectSubset<T, GardeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Gardes and returns the data updated in the database.
     * @param {GardeUpdateManyAndReturnArgs} args - Arguments to update many Gardes.
     * @example
     * // Update many Gardes
     * const garde = await prisma.garde.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Gardes and only return the `id`
     * const gardeWithIdOnly = await prisma.garde.updateManyAndReturn({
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
    updateManyAndReturn<T extends GardeUpdateManyAndReturnArgs>(args: SelectSubset<T, GardeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Garde.
     * @param {GardeUpsertArgs} args - Arguments to update or create a Garde.
     * @example
     * // Update or create a Garde
     * const garde = await prisma.garde.upsert({
     *   create: {
     *     // ... data to create a Garde
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Garde we want to update
     *   }
     * })
     */
    upsert<T extends GardeUpsertArgs>(args: SelectSubset<T, GardeUpsertArgs<ExtArgs>>): Prisma__GardeClient<$Result.GetResult<Prisma.$GardePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Gardes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeCountArgs} args - Arguments to filter Gardes to count.
     * @example
     * // Count the number of Gardes
     * const count = await prisma.garde.count({
     *   where: {
     *     // ... the filter for the Gardes we want to count
     *   }
     * })
    **/
    count<T extends GardeCountArgs>(
      args?: Subset<T, GardeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GardeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Garde.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends GardeAggregateArgs>(args: Subset<T, GardeAggregateArgs>): Prisma.PrismaPromise<GetGardeAggregateType<T>>

    /**
     * Group by Garde.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GardeGroupByArgs} args - Group by arguments.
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
      T extends GardeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GardeGroupByArgs['orderBy'] }
        : { orderBy?: GardeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, GardeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGardeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Garde model
   */
  readonly fields: GardeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Garde.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GardeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    medecin<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Garde model
   */
  interface GardeFieldRefs {
    readonly id: FieldRef<"Garde", 'Int'>
    readonly medecinId: FieldRef<"Garde", 'Int'>
    readonly dateDebut: FieldRef<"Garde", 'DateTime'>
    readonly dateFin: FieldRef<"Garde", 'DateTime'>
    readonly typeGarde: FieldRef<"Garde", 'TypeGardeEnum'>
  }
    

  // Custom InputTypes
  /**
   * Garde findUnique
   */
  export type GardeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * Filter, which Garde to fetch.
     */
    where: GardeWhereUniqueInput
  }

  /**
   * Garde findUniqueOrThrow
   */
  export type GardeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * Filter, which Garde to fetch.
     */
    where: GardeWhereUniqueInput
  }

  /**
   * Garde findFirst
   */
  export type GardeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * Filter, which Garde to fetch.
     */
    where?: GardeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gardes to fetch.
     */
    orderBy?: GardeOrderByWithRelationInput | GardeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Gardes.
     */
    cursor?: GardeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gardes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gardes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gardes.
     */
    distinct?: GardeScalarFieldEnum | GardeScalarFieldEnum[]
  }

  /**
   * Garde findFirstOrThrow
   */
  export type GardeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * Filter, which Garde to fetch.
     */
    where?: GardeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gardes to fetch.
     */
    orderBy?: GardeOrderByWithRelationInput | GardeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Gardes.
     */
    cursor?: GardeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gardes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gardes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gardes.
     */
    distinct?: GardeScalarFieldEnum | GardeScalarFieldEnum[]
  }

  /**
   * Garde findMany
   */
  export type GardeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * Filter, which Gardes to fetch.
     */
    where?: GardeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gardes to fetch.
     */
    orderBy?: GardeOrderByWithRelationInput | GardeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Gardes.
     */
    cursor?: GardeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gardes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gardes.
     */
    skip?: number
    distinct?: GardeScalarFieldEnum | GardeScalarFieldEnum[]
  }

  /**
   * Garde create
   */
  export type GardeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * The data needed to create a Garde.
     */
    data: XOR<GardeCreateInput, GardeUncheckedCreateInput>
  }

  /**
   * Garde createMany
   */
  export type GardeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Gardes.
     */
    data: GardeCreateManyInput | GardeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Garde createManyAndReturn
   */
  export type GardeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * The data used to create many Gardes.
     */
    data: GardeCreateManyInput | GardeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Garde update
   */
  export type GardeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * The data needed to update a Garde.
     */
    data: XOR<GardeUpdateInput, GardeUncheckedUpdateInput>
    /**
     * Choose, which Garde to update.
     */
    where: GardeWhereUniqueInput
  }

  /**
   * Garde updateMany
   */
  export type GardeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Gardes.
     */
    data: XOR<GardeUpdateManyMutationInput, GardeUncheckedUpdateManyInput>
    /**
     * Filter which Gardes to update
     */
    where?: GardeWhereInput
    /**
     * Limit how many Gardes to update.
     */
    limit?: number
  }

  /**
   * Garde updateManyAndReturn
   */
  export type GardeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * The data used to update Gardes.
     */
    data: XOR<GardeUpdateManyMutationInput, GardeUncheckedUpdateManyInput>
    /**
     * Filter which Gardes to update
     */
    where?: GardeWhereInput
    /**
     * Limit how many Gardes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Garde upsert
   */
  export type GardeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * The filter to search for the Garde to update in case it exists.
     */
    where: GardeWhereUniqueInput
    /**
     * In case the Garde found by the `where` argument doesn't exist, create a new Garde with this data.
     */
    create: XOR<GardeCreateInput, GardeUncheckedCreateInput>
    /**
     * In case the Garde was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GardeUpdateInput, GardeUncheckedUpdateInput>
  }

  /**
   * Garde delete
   */
  export type GardeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
    /**
     * Filter which Garde to delete.
     */
    where: GardeWhereUniqueInput
  }

  /**
   * Garde deleteMany
   */
  export type GardeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Gardes to delete
     */
    where?: GardeWhereInput
    /**
     * Limit how many Gardes to delete.
     */
    limit?: number
  }

  /**
   * Garde without action
   */
  export type GardeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Garde
     */
    select?: GardeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Garde
     */
    omit?: GardeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GardeInclude<ExtArgs> | null
  }


  /**
   * Model RendezVous
   */

  export type AggregateRendezVous = {
    _count: RendezVousCountAggregateOutputType | null
    _avg: RendezVousAvgAggregateOutputType | null
    _sum: RendezVousSumAggregateOutputType | null
    _min: RendezVousMinAggregateOutputType | null
    _max: RendezVousMaxAggregateOutputType | null
  }

  export type RendezVousAvgAggregateOutputType = {
    id: number | null
    patientId: number | null
    medecinId: number | null
    duree: number | null
  }

  export type RendezVousSumAggregateOutputType = {
    id: number | null
    patientId: number | null
    medecinId: number | null
    duree: number | null
  }

  export type RendezVousMinAggregateOutputType = {
    id: number | null
    patientId: number | null
    medecinId: number | null
    dateHeure: Date | null
    motif: string | null
    statut: $Enums.StatutRendezVous | null
    notes: string | null
    duree: number | null
  }

  export type RendezVousMaxAggregateOutputType = {
    id: number | null
    patientId: number | null
    medecinId: number | null
    dateHeure: Date | null
    motif: string | null
    statut: $Enums.StatutRendezVous | null
    notes: string | null
    duree: number | null
  }

  export type RendezVousCountAggregateOutputType = {
    id: number
    patientId: number
    medecinId: number
    dateHeure: number
    motif: number
    statut: number
    notes: number
    duree: number
    _all: number
  }


  export type RendezVousAvgAggregateInputType = {
    id?: true
    patientId?: true
    medecinId?: true
    duree?: true
  }

  export type RendezVousSumAggregateInputType = {
    id?: true
    patientId?: true
    medecinId?: true
    duree?: true
  }

  export type RendezVousMinAggregateInputType = {
    id?: true
    patientId?: true
    medecinId?: true
    dateHeure?: true
    motif?: true
    statut?: true
    notes?: true
    duree?: true
  }

  export type RendezVousMaxAggregateInputType = {
    id?: true
    patientId?: true
    medecinId?: true
    dateHeure?: true
    motif?: true
    statut?: true
    notes?: true
    duree?: true
  }

  export type RendezVousCountAggregateInputType = {
    id?: true
    patientId?: true
    medecinId?: true
    dateHeure?: true
    motif?: true
    statut?: true
    notes?: true
    duree?: true
    _all?: true
  }

  export type RendezVousAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RendezVous to aggregate.
     */
    where?: RendezVousWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RendezVous to fetch.
     */
    orderBy?: RendezVousOrderByWithRelationInput | RendezVousOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RendezVousWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RendezVous from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RendezVous.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RendezVous
    **/
    _count?: true | RendezVousCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RendezVousAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RendezVousSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RendezVousMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RendezVousMaxAggregateInputType
  }

  export type GetRendezVousAggregateType<T extends RendezVousAggregateArgs> = {
        [P in keyof T & keyof AggregateRendezVous]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRendezVous[P]>
      : GetScalarType<T[P], AggregateRendezVous[P]>
  }




  export type RendezVousGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RendezVousWhereInput
    orderBy?: RendezVousOrderByWithAggregationInput | RendezVousOrderByWithAggregationInput[]
    by: RendezVousScalarFieldEnum[] | RendezVousScalarFieldEnum
    having?: RendezVousScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RendezVousCountAggregateInputType | true
    _avg?: RendezVousAvgAggregateInputType
    _sum?: RendezVousSumAggregateInputType
    _min?: RendezVousMinAggregateInputType
    _max?: RendezVousMaxAggregateInputType
  }

  export type RendezVousGroupByOutputType = {
    id: number
    patientId: number
    medecinId: number
    dateHeure: Date
    motif: string
    statut: $Enums.StatutRendezVous
    notes: string | null
    duree: number | null
    _count: RendezVousCountAggregateOutputType | null
    _avg: RendezVousAvgAggregateOutputType | null
    _sum: RendezVousSumAggregateOutputType | null
    _min: RendezVousMinAggregateOutputType | null
    _max: RendezVousMaxAggregateOutputType | null
  }

  type GetRendezVousGroupByPayload<T extends RendezVousGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RendezVousGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RendezVousGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RendezVousGroupByOutputType[P]>
            : GetScalarType<T[P], RendezVousGroupByOutputType[P]>
        }
      >
    >


  export type RendezVousSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    patientId?: boolean
    medecinId?: boolean
    dateHeure?: boolean
    motif?: boolean
    statut?: boolean
    notes?: boolean
    duree?: boolean
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rendezVous"]>

  export type RendezVousSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    patientId?: boolean
    medecinId?: boolean
    dateHeure?: boolean
    motif?: boolean
    statut?: boolean
    notes?: boolean
    duree?: boolean
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rendezVous"]>

  export type RendezVousSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    patientId?: boolean
    medecinId?: boolean
    dateHeure?: boolean
    motif?: boolean
    statut?: boolean
    notes?: boolean
    duree?: boolean
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rendezVous"]>

  export type RendezVousSelectScalar = {
    id?: boolean
    patientId?: boolean
    medecinId?: boolean
    dateHeure?: boolean
    motif?: boolean
    statut?: boolean
    notes?: boolean
    duree?: boolean
  }

  export type RendezVousOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "patientId" | "medecinId" | "dateHeure" | "motif" | "statut" | "notes" | "duree", ExtArgs["result"]["rendezVous"]>
  export type RendezVousInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type RendezVousIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type RendezVousIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    patient?: boolean | PatientDefaultArgs<ExtArgs>
    medecin?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $RendezVousPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RendezVous"
    objects: {
      patient: Prisma.$PatientPayload<ExtArgs>
      medecin: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      patientId: number
      medecinId: number
      dateHeure: Date
      motif: string
      statut: $Enums.StatutRendezVous
      notes: string | null
      duree: number | null
    }, ExtArgs["result"]["rendezVous"]>
    composites: {}
  }

  type RendezVousGetPayload<S extends boolean | null | undefined | RendezVousDefaultArgs> = $Result.GetResult<Prisma.$RendezVousPayload, S>

  type RendezVousCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RendezVousFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RendezVousCountAggregateInputType | true
    }

  export interface RendezVousDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RendezVous'], meta: { name: 'RendezVous' } }
    /**
     * Find zero or one RendezVous that matches the filter.
     * @param {RendezVousFindUniqueArgs} args - Arguments to find a RendezVous
     * @example
     * // Get one RendezVous
     * const rendezVous = await prisma.rendezVous.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RendezVousFindUniqueArgs>(args: SelectSubset<T, RendezVousFindUniqueArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RendezVous that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RendezVousFindUniqueOrThrowArgs} args - Arguments to find a RendezVous
     * @example
     * // Get one RendezVous
     * const rendezVous = await prisma.rendezVous.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RendezVousFindUniqueOrThrowArgs>(args: SelectSubset<T, RendezVousFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RendezVous that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousFindFirstArgs} args - Arguments to find a RendezVous
     * @example
     * // Get one RendezVous
     * const rendezVous = await prisma.rendezVous.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RendezVousFindFirstArgs>(args?: SelectSubset<T, RendezVousFindFirstArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RendezVous that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousFindFirstOrThrowArgs} args - Arguments to find a RendezVous
     * @example
     * // Get one RendezVous
     * const rendezVous = await prisma.rendezVous.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RendezVousFindFirstOrThrowArgs>(args?: SelectSubset<T, RendezVousFindFirstOrThrowArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RendezVous that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RendezVous
     * const rendezVous = await prisma.rendezVous.findMany()
     * 
     * // Get first 10 RendezVous
     * const rendezVous = await prisma.rendezVous.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rendezVousWithIdOnly = await prisma.rendezVous.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RendezVousFindManyArgs>(args?: SelectSubset<T, RendezVousFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RendezVous.
     * @param {RendezVousCreateArgs} args - Arguments to create a RendezVous.
     * @example
     * // Create one RendezVous
     * const RendezVous = await prisma.rendezVous.create({
     *   data: {
     *     // ... data to create a RendezVous
     *   }
     * })
     * 
     */
    create<T extends RendezVousCreateArgs>(args: SelectSubset<T, RendezVousCreateArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RendezVous.
     * @param {RendezVousCreateManyArgs} args - Arguments to create many RendezVous.
     * @example
     * // Create many RendezVous
     * const rendezVous = await prisma.rendezVous.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RendezVousCreateManyArgs>(args?: SelectSubset<T, RendezVousCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RendezVous and returns the data saved in the database.
     * @param {RendezVousCreateManyAndReturnArgs} args - Arguments to create many RendezVous.
     * @example
     * // Create many RendezVous
     * const rendezVous = await prisma.rendezVous.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RendezVous and only return the `id`
     * const rendezVousWithIdOnly = await prisma.rendezVous.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RendezVousCreateManyAndReturnArgs>(args?: SelectSubset<T, RendezVousCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RendezVous.
     * @param {RendezVousDeleteArgs} args - Arguments to delete one RendezVous.
     * @example
     * // Delete one RendezVous
     * const RendezVous = await prisma.rendezVous.delete({
     *   where: {
     *     // ... filter to delete one RendezVous
     *   }
     * })
     * 
     */
    delete<T extends RendezVousDeleteArgs>(args: SelectSubset<T, RendezVousDeleteArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RendezVous.
     * @param {RendezVousUpdateArgs} args - Arguments to update one RendezVous.
     * @example
     * // Update one RendezVous
     * const rendezVous = await prisma.rendezVous.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RendezVousUpdateArgs>(args: SelectSubset<T, RendezVousUpdateArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RendezVous.
     * @param {RendezVousDeleteManyArgs} args - Arguments to filter RendezVous to delete.
     * @example
     * // Delete a few RendezVous
     * const { count } = await prisma.rendezVous.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RendezVousDeleteManyArgs>(args?: SelectSubset<T, RendezVousDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RendezVous.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RendezVous
     * const rendezVous = await prisma.rendezVous.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RendezVousUpdateManyArgs>(args: SelectSubset<T, RendezVousUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RendezVous and returns the data updated in the database.
     * @param {RendezVousUpdateManyAndReturnArgs} args - Arguments to update many RendezVous.
     * @example
     * // Update many RendezVous
     * const rendezVous = await prisma.rendezVous.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RendezVous and only return the `id`
     * const rendezVousWithIdOnly = await prisma.rendezVous.updateManyAndReturn({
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
    updateManyAndReturn<T extends RendezVousUpdateManyAndReturnArgs>(args: SelectSubset<T, RendezVousUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RendezVous.
     * @param {RendezVousUpsertArgs} args - Arguments to update or create a RendezVous.
     * @example
     * // Update or create a RendezVous
     * const rendezVous = await prisma.rendezVous.upsert({
     *   create: {
     *     // ... data to create a RendezVous
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RendezVous we want to update
     *   }
     * })
     */
    upsert<T extends RendezVousUpsertArgs>(args: SelectSubset<T, RendezVousUpsertArgs<ExtArgs>>): Prisma__RendezVousClient<$Result.GetResult<Prisma.$RendezVousPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RendezVous.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousCountArgs} args - Arguments to filter RendezVous to count.
     * @example
     * // Count the number of RendezVous
     * const count = await prisma.rendezVous.count({
     *   where: {
     *     // ... the filter for the RendezVous we want to count
     *   }
     * })
    **/
    count<T extends RendezVousCountArgs>(
      args?: Subset<T, RendezVousCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RendezVousCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RendezVous.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RendezVousAggregateArgs>(args: Subset<T, RendezVousAggregateArgs>): Prisma.PrismaPromise<GetRendezVousAggregateType<T>>

    /**
     * Group by RendezVous.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RendezVousGroupByArgs} args - Group by arguments.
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
      T extends RendezVousGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RendezVousGroupByArgs['orderBy'] }
        : { orderBy?: RendezVousGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RendezVousGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRendezVousGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RendezVous model
   */
  readonly fields: RendezVousFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RendezVous.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RendezVousClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    patient<T extends PatientDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PatientDefaultArgs<ExtArgs>>): Prisma__PatientClient<$Result.GetResult<Prisma.$PatientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    medecin<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the RendezVous model
   */
  interface RendezVousFieldRefs {
    readonly id: FieldRef<"RendezVous", 'Int'>
    readonly patientId: FieldRef<"RendezVous", 'Int'>
    readonly medecinId: FieldRef<"RendezVous", 'Int'>
    readonly dateHeure: FieldRef<"RendezVous", 'DateTime'>
    readonly motif: FieldRef<"RendezVous", 'String'>
    readonly statut: FieldRef<"RendezVous", 'StatutRendezVous'>
    readonly notes: FieldRef<"RendezVous", 'String'>
    readonly duree: FieldRef<"RendezVous", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * RendezVous findUnique
   */
  export type RendezVousFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * Filter, which RendezVous to fetch.
     */
    where: RendezVousWhereUniqueInput
  }

  /**
   * RendezVous findUniqueOrThrow
   */
  export type RendezVousFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * Filter, which RendezVous to fetch.
     */
    where: RendezVousWhereUniqueInput
  }

  /**
   * RendezVous findFirst
   */
  export type RendezVousFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * Filter, which RendezVous to fetch.
     */
    where?: RendezVousWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RendezVous to fetch.
     */
    orderBy?: RendezVousOrderByWithRelationInput | RendezVousOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RendezVous.
     */
    cursor?: RendezVousWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RendezVous from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RendezVous.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RendezVous.
     */
    distinct?: RendezVousScalarFieldEnum | RendezVousScalarFieldEnum[]
  }

  /**
   * RendezVous findFirstOrThrow
   */
  export type RendezVousFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * Filter, which RendezVous to fetch.
     */
    where?: RendezVousWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RendezVous to fetch.
     */
    orderBy?: RendezVousOrderByWithRelationInput | RendezVousOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RendezVous.
     */
    cursor?: RendezVousWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RendezVous from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RendezVous.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RendezVous.
     */
    distinct?: RendezVousScalarFieldEnum | RendezVousScalarFieldEnum[]
  }

  /**
   * RendezVous findMany
   */
  export type RendezVousFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * Filter, which RendezVous to fetch.
     */
    where?: RendezVousWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RendezVous to fetch.
     */
    orderBy?: RendezVousOrderByWithRelationInput | RendezVousOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RendezVous.
     */
    cursor?: RendezVousWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RendezVous from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RendezVous.
     */
    skip?: number
    distinct?: RendezVousScalarFieldEnum | RendezVousScalarFieldEnum[]
  }

  /**
   * RendezVous create
   */
  export type RendezVousCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * The data needed to create a RendezVous.
     */
    data: XOR<RendezVousCreateInput, RendezVousUncheckedCreateInput>
  }

  /**
   * RendezVous createMany
   */
  export type RendezVousCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RendezVous.
     */
    data: RendezVousCreateManyInput | RendezVousCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RendezVous createManyAndReturn
   */
  export type RendezVousCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * The data used to create many RendezVous.
     */
    data: RendezVousCreateManyInput | RendezVousCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RendezVous update
   */
  export type RendezVousUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * The data needed to update a RendezVous.
     */
    data: XOR<RendezVousUpdateInput, RendezVousUncheckedUpdateInput>
    /**
     * Choose, which RendezVous to update.
     */
    where: RendezVousWhereUniqueInput
  }

  /**
   * RendezVous updateMany
   */
  export type RendezVousUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RendezVous.
     */
    data: XOR<RendezVousUpdateManyMutationInput, RendezVousUncheckedUpdateManyInput>
    /**
     * Filter which RendezVous to update
     */
    where?: RendezVousWhereInput
    /**
     * Limit how many RendezVous to update.
     */
    limit?: number
  }

  /**
   * RendezVous updateManyAndReturn
   */
  export type RendezVousUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * The data used to update RendezVous.
     */
    data: XOR<RendezVousUpdateManyMutationInput, RendezVousUncheckedUpdateManyInput>
    /**
     * Filter which RendezVous to update
     */
    where?: RendezVousWhereInput
    /**
     * Limit how many RendezVous to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RendezVous upsert
   */
  export type RendezVousUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * The filter to search for the RendezVous to update in case it exists.
     */
    where: RendezVousWhereUniqueInput
    /**
     * In case the RendezVous found by the `where` argument doesn't exist, create a new RendezVous with this data.
     */
    create: XOR<RendezVousCreateInput, RendezVousUncheckedCreateInput>
    /**
     * In case the RendezVous was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RendezVousUpdateInput, RendezVousUncheckedUpdateInput>
  }

  /**
   * RendezVous delete
   */
  export type RendezVousDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
    /**
     * Filter which RendezVous to delete.
     */
    where: RendezVousWhereUniqueInput
  }

  /**
   * RendezVous deleteMany
   */
  export type RendezVousDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RendezVous to delete
     */
    where?: RendezVousWhereInput
    /**
     * Limit how many RendezVous to delete.
     */
    limit?: number
  }

  /**
   * RendezVous without action
   */
  export type RendezVousDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RendezVous
     */
    select?: RendezVousSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RendezVous
     */
    omit?: RendezVousOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RendezVousInclude<ExtArgs> | null
  }


  /**
   * Model HistoriqueAction
   */

  export type AggregateHistoriqueAction = {
    _count: HistoriqueActionCountAggregateOutputType | null
    _avg: HistoriqueActionAvgAggregateOutputType | null
    _sum: HistoriqueActionSumAggregateOutputType | null
    _min: HistoriqueActionMinAggregateOutputType | null
    _max: HistoriqueActionMaxAggregateOutputType | null
  }

  export type HistoriqueActionAvgAggregateOutputType = {
    id: number | null
    utilisateurId: number | null
    entityId: number | null
  }

  export type HistoriqueActionSumAggregateOutputType = {
    id: number | null
    utilisateurId: number | null
    entityId: number | null
  }

  export type HistoriqueActionMinAggregateOutputType = {
    id: number | null
    utilisateurId: number | null
    type: $Enums.ActionType | null
    action: string | null
    entityType: string | null
    entityId: number | null
    details: string | null
    dateAction: Date | null
  }

  export type HistoriqueActionMaxAggregateOutputType = {
    id: number | null
    utilisateurId: number | null
    type: $Enums.ActionType | null
    action: string | null
    entityType: string | null
    entityId: number | null
    details: string | null
    dateAction: Date | null
  }

  export type HistoriqueActionCountAggregateOutputType = {
    id: number
    utilisateurId: number
    type: number
    action: number
    entityType: number
    entityId: number
    details: number
    dateAction: number
    _all: number
  }


  export type HistoriqueActionAvgAggregateInputType = {
    id?: true
    utilisateurId?: true
    entityId?: true
  }

  export type HistoriqueActionSumAggregateInputType = {
    id?: true
    utilisateurId?: true
    entityId?: true
  }

  export type HistoriqueActionMinAggregateInputType = {
    id?: true
    utilisateurId?: true
    type?: true
    action?: true
    entityType?: true
    entityId?: true
    details?: true
    dateAction?: true
  }

  export type HistoriqueActionMaxAggregateInputType = {
    id?: true
    utilisateurId?: true
    type?: true
    action?: true
    entityType?: true
    entityId?: true
    details?: true
    dateAction?: true
  }

  export type HistoriqueActionCountAggregateInputType = {
    id?: true
    utilisateurId?: true
    type?: true
    action?: true
    entityType?: true
    entityId?: true
    details?: true
    dateAction?: true
    _all?: true
  }

  export type HistoriqueActionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HistoriqueAction to aggregate.
     */
    where?: HistoriqueActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HistoriqueActions to fetch.
     */
    orderBy?: HistoriqueActionOrderByWithRelationInput | HistoriqueActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HistoriqueActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HistoriqueActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HistoriqueActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HistoriqueActions
    **/
    _count?: true | HistoriqueActionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HistoriqueActionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HistoriqueActionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HistoriqueActionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HistoriqueActionMaxAggregateInputType
  }

  export type GetHistoriqueActionAggregateType<T extends HistoriqueActionAggregateArgs> = {
        [P in keyof T & keyof AggregateHistoriqueAction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHistoriqueAction[P]>
      : GetScalarType<T[P], AggregateHistoriqueAction[P]>
  }




  export type HistoriqueActionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HistoriqueActionWhereInput
    orderBy?: HistoriqueActionOrderByWithAggregationInput | HistoriqueActionOrderByWithAggregationInput[]
    by: HistoriqueActionScalarFieldEnum[] | HistoriqueActionScalarFieldEnum
    having?: HistoriqueActionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HistoriqueActionCountAggregateInputType | true
    _avg?: HistoriqueActionAvgAggregateInputType
    _sum?: HistoriqueActionSumAggregateInputType
    _min?: HistoriqueActionMinAggregateInputType
    _max?: HistoriqueActionMaxAggregateInputType
  }

  export type HistoriqueActionGroupByOutputType = {
    id: number
    utilisateurId: number
    type: $Enums.ActionType
    action: string
    entityType: string | null
    entityId: number | null
    details: string | null
    dateAction: Date
    _count: HistoriqueActionCountAggregateOutputType | null
    _avg: HistoriqueActionAvgAggregateOutputType | null
    _sum: HistoriqueActionSumAggregateOutputType | null
    _min: HistoriqueActionMinAggregateOutputType | null
    _max: HistoriqueActionMaxAggregateOutputType | null
  }

  type GetHistoriqueActionGroupByPayload<T extends HistoriqueActionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HistoriqueActionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HistoriqueActionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HistoriqueActionGroupByOutputType[P]>
            : GetScalarType<T[P], HistoriqueActionGroupByOutputType[P]>
        }
      >
    >


  export type HistoriqueActionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    utilisateurId?: boolean
    type?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    details?: boolean
    dateAction?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["historiqueAction"]>

  export type HistoriqueActionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    utilisateurId?: boolean
    type?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    details?: boolean
    dateAction?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["historiqueAction"]>

  export type HistoriqueActionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    utilisateurId?: boolean
    type?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    details?: boolean
    dateAction?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["historiqueAction"]>

  export type HistoriqueActionSelectScalar = {
    id?: boolean
    utilisateurId?: boolean
    type?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    details?: boolean
    dateAction?: boolean
  }

  export type HistoriqueActionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "utilisateurId" | "type" | "action" | "entityType" | "entityId" | "details" | "dateAction", ExtArgs["result"]["historiqueAction"]>
  export type HistoriqueActionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type HistoriqueActionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type HistoriqueActionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $HistoriqueActionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HistoriqueAction"
    objects: {
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      utilisateurId: number
      type: $Enums.ActionType
      action: string
      entityType: string | null
      entityId: number | null
      details: string | null
      dateAction: Date
    }, ExtArgs["result"]["historiqueAction"]>
    composites: {}
  }

  type HistoriqueActionGetPayload<S extends boolean | null | undefined | HistoriqueActionDefaultArgs> = $Result.GetResult<Prisma.$HistoriqueActionPayload, S>

  type HistoriqueActionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HistoriqueActionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HistoriqueActionCountAggregateInputType | true
    }

  export interface HistoriqueActionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HistoriqueAction'], meta: { name: 'HistoriqueAction' } }
    /**
     * Find zero or one HistoriqueAction that matches the filter.
     * @param {HistoriqueActionFindUniqueArgs} args - Arguments to find a HistoriqueAction
     * @example
     * // Get one HistoriqueAction
     * const historiqueAction = await prisma.historiqueAction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HistoriqueActionFindUniqueArgs>(args: SelectSubset<T, HistoriqueActionFindUniqueArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HistoriqueAction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HistoriqueActionFindUniqueOrThrowArgs} args - Arguments to find a HistoriqueAction
     * @example
     * // Get one HistoriqueAction
     * const historiqueAction = await prisma.historiqueAction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HistoriqueActionFindUniqueOrThrowArgs>(args: SelectSubset<T, HistoriqueActionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HistoriqueAction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionFindFirstArgs} args - Arguments to find a HistoriqueAction
     * @example
     * // Get one HistoriqueAction
     * const historiqueAction = await prisma.historiqueAction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HistoriqueActionFindFirstArgs>(args?: SelectSubset<T, HistoriqueActionFindFirstArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HistoriqueAction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionFindFirstOrThrowArgs} args - Arguments to find a HistoriqueAction
     * @example
     * // Get one HistoriqueAction
     * const historiqueAction = await prisma.historiqueAction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HistoriqueActionFindFirstOrThrowArgs>(args?: SelectSubset<T, HistoriqueActionFindFirstOrThrowArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HistoriqueActions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HistoriqueActions
     * const historiqueActions = await prisma.historiqueAction.findMany()
     * 
     * // Get first 10 HistoriqueActions
     * const historiqueActions = await prisma.historiqueAction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const historiqueActionWithIdOnly = await prisma.historiqueAction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HistoriqueActionFindManyArgs>(args?: SelectSubset<T, HistoriqueActionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HistoriqueAction.
     * @param {HistoriqueActionCreateArgs} args - Arguments to create a HistoriqueAction.
     * @example
     * // Create one HistoriqueAction
     * const HistoriqueAction = await prisma.historiqueAction.create({
     *   data: {
     *     // ... data to create a HistoriqueAction
     *   }
     * })
     * 
     */
    create<T extends HistoriqueActionCreateArgs>(args: SelectSubset<T, HistoriqueActionCreateArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HistoriqueActions.
     * @param {HistoriqueActionCreateManyArgs} args - Arguments to create many HistoriqueActions.
     * @example
     * // Create many HistoriqueActions
     * const historiqueAction = await prisma.historiqueAction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HistoriqueActionCreateManyArgs>(args?: SelectSubset<T, HistoriqueActionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HistoriqueActions and returns the data saved in the database.
     * @param {HistoriqueActionCreateManyAndReturnArgs} args - Arguments to create many HistoriqueActions.
     * @example
     * // Create many HistoriqueActions
     * const historiqueAction = await prisma.historiqueAction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HistoriqueActions and only return the `id`
     * const historiqueActionWithIdOnly = await prisma.historiqueAction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HistoriqueActionCreateManyAndReturnArgs>(args?: SelectSubset<T, HistoriqueActionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a HistoriqueAction.
     * @param {HistoriqueActionDeleteArgs} args - Arguments to delete one HistoriqueAction.
     * @example
     * // Delete one HistoriqueAction
     * const HistoriqueAction = await prisma.historiqueAction.delete({
     *   where: {
     *     // ... filter to delete one HistoriqueAction
     *   }
     * })
     * 
     */
    delete<T extends HistoriqueActionDeleteArgs>(args: SelectSubset<T, HistoriqueActionDeleteArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HistoriqueAction.
     * @param {HistoriqueActionUpdateArgs} args - Arguments to update one HistoriqueAction.
     * @example
     * // Update one HistoriqueAction
     * const historiqueAction = await prisma.historiqueAction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HistoriqueActionUpdateArgs>(args: SelectSubset<T, HistoriqueActionUpdateArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HistoriqueActions.
     * @param {HistoriqueActionDeleteManyArgs} args - Arguments to filter HistoriqueActions to delete.
     * @example
     * // Delete a few HistoriqueActions
     * const { count } = await prisma.historiqueAction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HistoriqueActionDeleteManyArgs>(args?: SelectSubset<T, HistoriqueActionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HistoriqueActions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HistoriqueActions
     * const historiqueAction = await prisma.historiqueAction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HistoriqueActionUpdateManyArgs>(args: SelectSubset<T, HistoriqueActionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HistoriqueActions and returns the data updated in the database.
     * @param {HistoriqueActionUpdateManyAndReturnArgs} args - Arguments to update many HistoriqueActions.
     * @example
     * // Update many HistoriqueActions
     * const historiqueAction = await prisma.historiqueAction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more HistoriqueActions and only return the `id`
     * const historiqueActionWithIdOnly = await prisma.historiqueAction.updateManyAndReturn({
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
    updateManyAndReturn<T extends HistoriqueActionUpdateManyAndReturnArgs>(args: SelectSubset<T, HistoriqueActionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one HistoriqueAction.
     * @param {HistoriqueActionUpsertArgs} args - Arguments to update or create a HistoriqueAction.
     * @example
     * // Update or create a HistoriqueAction
     * const historiqueAction = await prisma.historiqueAction.upsert({
     *   create: {
     *     // ... data to create a HistoriqueAction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HistoriqueAction we want to update
     *   }
     * })
     */
    upsert<T extends HistoriqueActionUpsertArgs>(args: SelectSubset<T, HistoriqueActionUpsertArgs<ExtArgs>>): Prisma__HistoriqueActionClient<$Result.GetResult<Prisma.$HistoriqueActionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of HistoriqueActions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionCountArgs} args - Arguments to filter HistoriqueActions to count.
     * @example
     * // Count the number of HistoriqueActions
     * const count = await prisma.historiqueAction.count({
     *   where: {
     *     // ... the filter for the HistoriqueActions we want to count
     *   }
     * })
    **/
    count<T extends HistoriqueActionCountArgs>(
      args?: Subset<T, HistoriqueActionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HistoriqueActionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HistoriqueAction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HistoriqueActionAggregateArgs>(args: Subset<T, HistoriqueActionAggregateArgs>): Prisma.PrismaPromise<GetHistoriqueActionAggregateType<T>>

    /**
     * Group by HistoriqueAction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoriqueActionGroupByArgs} args - Group by arguments.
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
      T extends HistoriqueActionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HistoriqueActionGroupByArgs['orderBy'] }
        : { orderBy?: HistoriqueActionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HistoriqueActionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHistoriqueActionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HistoriqueAction model
   */
  readonly fields: HistoriqueActionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HistoriqueAction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HistoriqueActionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the HistoriqueAction model
   */
  interface HistoriqueActionFieldRefs {
    readonly id: FieldRef<"HistoriqueAction", 'Int'>
    readonly utilisateurId: FieldRef<"HistoriqueAction", 'Int'>
    readonly type: FieldRef<"HistoriqueAction", 'ActionType'>
    readonly action: FieldRef<"HistoriqueAction", 'String'>
    readonly entityType: FieldRef<"HistoriqueAction", 'String'>
    readonly entityId: FieldRef<"HistoriqueAction", 'Int'>
    readonly details: FieldRef<"HistoriqueAction", 'String'>
    readonly dateAction: FieldRef<"HistoriqueAction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * HistoriqueAction findUnique
   */
  export type HistoriqueActionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * Filter, which HistoriqueAction to fetch.
     */
    where: HistoriqueActionWhereUniqueInput
  }

  /**
   * HistoriqueAction findUniqueOrThrow
   */
  export type HistoriqueActionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * Filter, which HistoriqueAction to fetch.
     */
    where: HistoriqueActionWhereUniqueInput
  }

  /**
   * HistoriqueAction findFirst
   */
  export type HistoriqueActionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * Filter, which HistoriqueAction to fetch.
     */
    where?: HistoriqueActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HistoriqueActions to fetch.
     */
    orderBy?: HistoriqueActionOrderByWithRelationInput | HistoriqueActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HistoriqueActions.
     */
    cursor?: HistoriqueActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HistoriqueActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HistoriqueActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HistoriqueActions.
     */
    distinct?: HistoriqueActionScalarFieldEnum | HistoriqueActionScalarFieldEnum[]
  }

  /**
   * HistoriqueAction findFirstOrThrow
   */
  export type HistoriqueActionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * Filter, which HistoriqueAction to fetch.
     */
    where?: HistoriqueActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HistoriqueActions to fetch.
     */
    orderBy?: HistoriqueActionOrderByWithRelationInput | HistoriqueActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HistoriqueActions.
     */
    cursor?: HistoriqueActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HistoriqueActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HistoriqueActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HistoriqueActions.
     */
    distinct?: HistoriqueActionScalarFieldEnum | HistoriqueActionScalarFieldEnum[]
  }

  /**
   * HistoriqueAction findMany
   */
  export type HistoriqueActionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * Filter, which HistoriqueActions to fetch.
     */
    where?: HistoriqueActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HistoriqueActions to fetch.
     */
    orderBy?: HistoriqueActionOrderByWithRelationInput | HistoriqueActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HistoriqueActions.
     */
    cursor?: HistoriqueActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HistoriqueActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HistoriqueActions.
     */
    skip?: number
    distinct?: HistoriqueActionScalarFieldEnum | HistoriqueActionScalarFieldEnum[]
  }

  /**
   * HistoriqueAction create
   */
  export type HistoriqueActionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * The data needed to create a HistoriqueAction.
     */
    data: XOR<HistoriqueActionCreateInput, HistoriqueActionUncheckedCreateInput>
  }

  /**
   * HistoriqueAction createMany
   */
  export type HistoriqueActionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HistoriqueActions.
     */
    data: HistoriqueActionCreateManyInput | HistoriqueActionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * HistoriqueAction createManyAndReturn
   */
  export type HistoriqueActionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * The data used to create many HistoriqueActions.
     */
    data: HistoriqueActionCreateManyInput | HistoriqueActionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HistoriqueAction update
   */
  export type HistoriqueActionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * The data needed to update a HistoriqueAction.
     */
    data: XOR<HistoriqueActionUpdateInput, HistoriqueActionUncheckedUpdateInput>
    /**
     * Choose, which HistoriqueAction to update.
     */
    where: HistoriqueActionWhereUniqueInput
  }

  /**
   * HistoriqueAction updateMany
   */
  export type HistoriqueActionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HistoriqueActions.
     */
    data: XOR<HistoriqueActionUpdateManyMutationInput, HistoriqueActionUncheckedUpdateManyInput>
    /**
     * Filter which HistoriqueActions to update
     */
    where?: HistoriqueActionWhereInput
    /**
     * Limit how many HistoriqueActions to update.
     */
    limit?: number
  }

  /**
   * HistoriqueAction updateManyAndReturn
   */
  export type HistoriqueActionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * The data used to update HistoriqueActions.
     */
    data: XOR<HistoriqueActionUpdateManyMutationInput, HistoriqueActionUncheckedUpdateManyInput>
    /**
     * Filter which HistoriqueActions to update
     */
    where?: HistoriqueActionWhereInput
    /**
     * Limit how many HistoriqueActions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * HistoriqueAction upsert
   */
  export type HistoriqueActionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * The filter to search for the HistoriqueAction to update in case it exists.
     */
    where: HistoriqueActionWhereUniqueInput
    /**
     * In case the HistoriqueAction found by the `where` argument doesn't exist, create a new HistoriqueAction with this data.
     */
    create: XOR<HistoriqueActionCreateInput, HistoriqueActionUncheckedCreateInput>
    /**
     * In case the HistoriqueAction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HistoriqueActionUpdateInput, HistoriqueActionUncheckedUpdateInput>
  }

  /**
   * HistoriqueAction delete
   */
  export type HistoriqueActionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
    /**
     * Filter which HistoriqueAction to delete.
     */
    where: HistoriqueActionWhereUniqueInput
  }

  /**
   * HistoriqueAction deleteMany
   */
  export type HistoriqueActionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HistoriqueActions to delete
     */
    where?: HistoriqueActionWhereInput
    /**
     * Limit how many HistoriqueActions to delete.
     */
    limit?: number
  }

  /**
   * HistoriqueAction without action
   */
  export type HistoriqueActionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HistoriqueAction
     */
    select?: HistoriqueActionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HistoriqueAction
     */
    omit?: HistoriqueActionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoriqueActionInclude<ExtArgs> | null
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


  export const UtilisateurScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    prenom: 'prenom',
    email: 'email',
    mot_de_passe: 'mot_de_passe',
    role: 'role',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UtilisateurScalarFieldEnum = (typeof UtilisateurScalarFieldEnum)[keyof typeof UtilisateurScalarFieldEnum]


  export const PatientScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    prenom: 'prenom',
    dateNaissance: 'dateNaissance',
    sexe: 'sexe',
    adresse: 'adresse',
    dateCreation: 'dateCreation'
  };

  export type PatientScalarFieldEnum = (typeof PatientScalarFieldEnum)[keyof typeof PatientScalarFieldEnum]


  export const DossierMedicalScalarFieldEnum: {
    id: 'id',
    patientId: 'patientId',
    dateCreation: 'dateCreation',
    creePar: 'creePar'
  };

  export type DossierMedicalScalarFieldEnum = (typeof DossierMedicalScalarFieldEnum)[keyof typeof DossierMedicalScalarFieldEnum]


  export const FichierConsultationScalarFieldEnum: {
    id: 'id',
    dossierId: 'dossierId',
    motifConsultation: 'motifConsultation',
    diagnostic: 'diagnostic',
    prescriptions: 'prescriptions',
    observations: 'observations',
    typeConsultation: 'typeConsultation',
    dateConsultation: 'dateConsultation',
    creePar: 'creePar'
  };

  export type FichierConsultationScalarFieldEnum = (typeof FichierConsultationScalarFieldEnum)[keyof typeof FichierConsultationScalarFieldEnum]


  export const SuiviMedicalScalarFieldEnum: {
    id: 'id',
    fichierConsultationId: 'fichierConsultationId',
    typeSuivi: 'typeSuivi',
    details: 'details',
    dateSuivi: 'dateSuivi'
  };

  export type SuiviMedicalScalarFieldEnum = (typeof SuiviMedicalScalarFieldEnum)[keyof typeof SuiviMedicalScalarFieldEnum]


  export const GardeScalarFieldEnum: {
    id: 'id',
    medecinId: 'medecinId',
    dateDebut: 'dateDebut',
    dateFin: 'dateFin',
    typeGarde: 'typeGarde'
  };

  export type GardeScalarFieldEnum = (typeof GardeScalarFieldEnum)[keyof typeof GardeScalarFieldEnum]


  export const RendezVousScalarFieldEnum: {
    id: 'id',
    patientId: 'patientId',
    medecinId: 'medecinId',
    dateHeure: 'dateHeure',
    motif: 'motif',
    statut: 'statut',
    notes: 'notes',
    duree: 'duree'
  };

  export type RendezVousScalarFieldEnum = (typeof RendezVousScalarFieldEnum)[keyof typeof RendezVousScalarFieldEnum]


  export const HistoriqueActionScalarFieldEnum: {
    id: 'id',
    utilisateurId: 'utilisateurId',
    type: 'type',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    details: 'details',
    dateAction: 'dateAction'
  };

  export type HistoriqueActionScalarFieldEnum = (typeof HistoriqueActionScalarFieldEnum)[keyof typeof HistoriqueActionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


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


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'RoleUtilisateur'
   */
  export type EnumRoleUtilisateurFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RoleUtilisateur'>
    


  /**
   * Reference to a field of type 'RoleUtilisateur[]'
   */
  export type ListEnumRoleUtilisateurFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RoleUtilisateur[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'TypeConsultationEnum'
   */
  export type EnumTypeConsultationEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeConsultationEnum'>
    


  /**
   * Reference to a field of type 'TypeConsultationEnum[]'
   */
  export type ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeConsultationEnum[]'>
    


  /**
   * Reference to a field of type 'TypeSuiviEnum'
   */
  export type EnumTypeSuiviEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeSuiviEnum'>
    


  /**
   * Reference to a field of type 'TypeSuiviEnum[]'
   */
  export type ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeSuiviEnum[]'>
    


  /**
   * Reference to a field of type 'TypeGardeEnum'
   */
  export type EnumTypeGardeEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeGardeEnum'>
    


  /**
   * Reference to a field of type 'TypeGardeEnum[]'
   */
  export type ListEnumTypeGardeEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeGardeEnum[]'>
    


  /**
   * Reference to a field of type 'StatutRendezVous'
   */
  export type EnumStatutRendezVousFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutRendezVous'>
    


  /**
   * Reference to a field of type 'StatutRendezVous[]'
   */
  export type ListEnumStatutRendezVousFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutRendezVous[]'>
    


  /**
   * Reference to a field of type 'ActionType'
   */
  export type EnumActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ActionType'>
    


  /**
   * Reference to a field of type 'ActionType[]'
   */
  export type ListEnumActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ActionType[]'>
    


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


  export type UtilisateurWhereInput = {
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[]
    OR?: UtilisateurWhereInput[]
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[]
    id?: IntFilter<"Utilisateur"> | number
    nom?: StringFilter<"Utilisateur"> | string
    prenom?: StringFilter<"Utilisateur"> | string
    email?: StringFilter<"Utilisateur"> | string
    mot_de_passe?: StringFilter<"Utilisateur"> | string
    role?: EnumRoleUtilisateurFilter<"Utilisateur"> | $Enums.RoleUtilisateur
    isActive?: BoolFilter<"Utilisateur"> | boolean
    createdAt?: DateTimeFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeFilter<"Utilisateur"> | Date | string
    dossiersCreees?: DossierMedicalListRelationFilter
    consultationsCreees?: FichierConsultationListRelationFilter
    Garde?: GardeListRelationFilter
    RendezVous?: RendezVousListRelationFilter
    historiqueAction?: HistoriqueActionListRelationFilter
  }

  export type UtilisateurOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    email?: SortOrder
    mot_de_passe?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    dossiersCreees?: DossierMedicalOrderByRelationAggregateInput
    consultationsCreees?: FichierConsultationOrderByRelationAggregateInput
    Garde?: GardeOrderByRelationAggregateInput
    RendezVous?: RendezVousOrderByRelationAggregateInput
    historiqueAction?: HistoriqueActionOrderByRelationAggregateInput
  }

  export type UtilisateurWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[]
    OR?: UtilisateurWhereInput[]
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[]
    nom?: StringFilter<"Utilisateur"> | string
    prenom?: StringFilter<"Utilisateur"> | string
    mot_de_passe?: StringFilter<"Utilisateur"> | string
    role?: EnumRoleUtilisateurFilter<"Utilisateur"> | $Enums.RoleUtilisateur
    isActive?: BoolFilter<"Utilisateur"> | boolean
    createdAt?: DateTimeFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeFilter<"Utilisateur"> | Date | string
    dossiersCreees?: DossierMedicalListRelationFilter
    consultationsCreees?: FichierConsultationListRelationFilter
    Garde?: GardeListRelationFilter
    RendezVous?: RendezVousListRelationFilter
    historiqueAction?: HistoriqueActionListRelationFilter
  }, "id" | "email">

  export type UtilisateurOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    email?: SortOrder
    mot_de_passe?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UtilisateurCountOrderByAggregateInput
    _avg?: UtilisateurAvgOrderByAggregateInput
    _max?: UtilisateurMaxOrderByAggregateInput
    _min?: UtilisateurMinOrderByAggregateInput
    _sum?: UtilisateurSumOrderByAggregateInput
  }

  export type UtilisateurScalarWhereWithAggregatesInput = {
    AND?: UtilisateurScalarWhereWithAggregatesInput | UtilisateurScalarWhereWithAggregatesInput[]
    OR?: UtilisateurScalarWhereWithAggregatesInput[]
    NOT?: UtilisateurScalarWhereWithAggregatesInput | UtilisateurScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Utilisateur"> | number
    nom?: StringWithAggregatesFilter<"Utilisateur"> | string
    prenom?: StringWithAggregatesFilter<"Utilisateur"> | string
    email?: StringWithAggregatesFilter<"Utilisateur"> | string
    mot_de_passe?: StringWithAggregatesFilter<"Utilisateur"> | string
    role?: EnumRoleUtilisateurWithAggregatesFilter<"Utilisateur"> | $Enums.RoleUtilisateur
    isActive?: BoolWithAggregatesFilter<"Utilisateur"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string
  }

  export type PatientWhereInput = {
    AND?: PatientWhereInput | PatientWhereInput[]
    OR?: PatientWhereInput[]
    NOT?: PatientWhereInput | PatientWhereInput[]
    id?: IntFilter<"Patient"> | number
    nom?: StringFilter<"Patient"> | string
    prenom?: StringFilter<"Patient"> | string
    dateNaissance?: DateTimeFilter<"Patient"> | Date | string
    sexe?: StringNullableFilter<"Patient"> | string | null
    adresse?: StringNullableFilter<"Patient"> | string | null
    dateCreation?: DateTimeNullableFilter<"Patient"> | Date | string | null
    dossierMedical?: XOR<DossierMedicalNullableScalarRelationFilter, DossierMedicalWhereInput> | null
    RendezVous?: RendezVousListRelationFilter
  }

  export type PatientOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    dateNaissance?: SortOrder
    sexe?: SortOrderInput | SortOrder
    adresse?: SortOrderInput | SortOrder
    dateCreation?: SortOrderInput | SortOrder
    dossierMedical?: DossierMedicalOrderByWithRelationInput
    RendezVous?: RendezVousOrderByRelationAggregateInput
  }

  export type PatientWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PatientWhereInput | PatientWhereInput[]
    OR?: PatientWhereInput[]
    NOT?: PatientWhereInput | PatientWhereInput[]
    nom?: StringFilter<"Patient"> | string
    prenom?: StringFilter<"Patient"> | string
    dateNaissance?: DateTimeFilter<"Patient"> | Date | string
    sexe?: StringNullableFilter<"Patient"> | string | null
    adresse?: StringNullableFilter<"Patient"> | string | null
    dateCreation?: DateTimeNullableFilter<"Patient"> | Date | string | null
    dossierMedical?: XOR<DossierMedicalNullableScalarRelationFilter, DossierMedicalWhereInput> | null
    RendezVous?: RendezVousListRelationFilter
  }, "id">

  export type PatientOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    dateNaissance?: SortOrder
    sexe?: SortOrderInput | SortOrder
    adresse?: SortOrderInput | SortOrder
    dateCreation?: SortOrderInput | SortOrder
    _count?: PatientCountOrderByAggregateInput
    _avg?: PatientAvgOrderByAggregateInput
    _max?: PatientMaxOrderByAggregateInput
    _min?: PatientMinOrderByAggregateInput
    _sum?: PatientSumOrderByAggregateInput
  }

  export type PatientScalarWhereWithAggregatesInput = {
    AND?: PatientScalarWhereWithAggregatesInput | PatientScalarWhereWithAggregatesInput[]
    OR?: PatientScalarWhereWithAggregatesInput[]
    NOT?: PatientScalarWhereWithAggregatesInput | PatientScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Patient"> | number
    nom?: StringWithAggregatesFilter<"Patient"> | string
    prenom?: StringWithAggregatesFilter<"Patient"> | string
    dateNaissance?: DateTimeWithAggregatesFilter<"Patient"> | Date | string
    sexe?: StringNullableWithAggregatesFilter<"Patient"> | string | null
    adresse?: StringNullableWithAggregatesFilter<"Patient"> | string | null
    dateCreation?: DateTimeNullableWithAggregatesFilter<"Patient"> | Date | string | null
  }

  export type DossierMedicalWhereInput = {
    AND?: DossierMedicalWhereInput | DossierMedicalWhereInput[]
    OR?: DossierMedicalWhereInput[]
    NOT?: DossierMedicalWhereInput | DossierMedicalWhereInput[]
    id?: IntFilter<"DossierMedical"> | number
    patientId?: IntFilter<"DossierMedical"> | number
    dateCreation?: DateTimeNullableFilter<"DossierMedical"> | Date | string | null
    creePar?: IntNullableFilter<"DossierMedical"> | number | null
    utilisateurCreateur?: XOR<UtilisateurNullableScalarRelationFilter, UtilisateurWhereInput> | null
    patient?: XOR<PatientScalarRelationFilter, PatientWhereInput>
    fichiersConsultation?: FichierConsultationListRelationFilter
  }

  export type DossierMedicalOrderByWithRelationInput = {
    id?: SortOrder
    patientId?: SortOrder
    dateCreation?: SortOrderInput | SortOrder
    creePar?: SortOrderInput | SortOrder
    utilisateurCreateur?: UtilisateurOrderByWithRelationInput
    patient?: PatientOrderByWithRelationInput
    fichiersConsultation?: FichierConsultationOrderByRelationAggregateInput
  }

  export type DossierMedicalWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    patientId?: number
    AND?: DossierMedicalWhereInput | DossierMedicalWhereInput[]
    OR?: DossierMedicalWhereInput[]
    NOT?: DossierMedicalWhereInput | DossierMedicalWhereInput[]
    dateCreation?: DateTimeNullableFilter<"DossierMedical"> | Date | string | null
    creePar?: IntNullableFilter<"DossierMedical"> | number | null
    utilisateurCreateur?: XOR<UtilisateurNullableScalarRelationFilter, UtilisateurWhereInput> | null
    patient?: XOR<PatientScalarRelationFilter, PatientWhereInput>
    fichiersConsultation?: FichierConsultationListRelationFilter
  }, "id" | "patientId">

  export type DossierMedicalOrderByWithAggregationInput = {
    id?: SortOrder
    patientId?: SortOrder
    dateCreation?: SortOrderInput | SortOrder
    creePar?: SortOrderInput | SortOrder
    _count?: DossierMedicalCountOrderByAggregateInput
    _avg?: DossierMedicalAvgOrderByAggregateInput
    _max?: DossierMedicalMaxOrderByAggregateInput
    _min?: DossierMedicalMinOrderByAggregateInput
    _sum?: DossierMedicalSumOrderByAggregateInput
  }

  export type DossierMedicalScalarWhereWithAggregatesInput = {
    AND?: DossierMedicalScalarWhereWithAggregatesInput | DossierMedicalScalarWhereWithAggregatesInput[]
    OR?: DossierMedicalScalarWhereWithAggregatesInput[]
    NOT?: DossierMedicalScalarWhereWithAggregatesInput | DossierMedicalScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"DossierMedical"> | number
    patientId?: IntWithAggregatesFilter<"DossierMedical"> | number
    dateCreation?: DateTimeNullableWithAggregatesFilter<"DossierMedical"> | Date | string | null
    creePar?: IntNullableWithAggregatesFilter<"DossierMedical"> | number | null
  }

  export type FichierConsultationWhereInput = {
    AND?: FichierConsultationWhereInput | FichierConsultationWhereInput[]
    OR?: FichierConsultationWhereInput[]
    NOT?: FichierConsultationWhereInput | FichierConsultationWhereInput[]
    id?: IntFilter<"FichierConsultation"> | number
    dossierId?: IntFilter<"FichierConsultation"> | number
    motifConsultation?: StringFilter<"FichierConsultation"> | string
    diagnostic?: StringNullableFilter<"FichierConsultation"> | string | null
    prescriptions?: StringNullableFilter<"FichierConsultation"> | string | null
    observations?: StringNullableFilter<"FichierConsultation"> | string | null
    typeConsultation?: EnumTypeConsultationEnumFilter<"FichierConsultation"> | $Enums.TypeConsultationEnum
    dateConsultation?: DateTimeNullableFilter<"FichierConsultation"> | Date | string | null
    creePar?: IntNullableFilter<"FichierConsultation"> | number | null
    utilisateurCreateur?: XOR<UtilisateurNullableScalarRelationFilter, UtilisateurWhereInput> | null
    dossierMedical?: XOR<DossierMedicalScalarRelationFilter, DossierMedicalWhereInput>
    suivisMedicaux?: SuiviMedicalListRelationFilter
  }

  export type FichierConsultationOrderByWithRelationInput = {
    id?: SortOrder
    dossierId?: SortOrder
    motifConsultation?: SortOrder
    diagnostic?: SortOrderInput | SortOrder
    prescriptions?: SortOrderInput | SortOrder
    observations?: SortOrderInput | SortOrder
    typeConsultation?: SortOrder
    dateConsultation?: SortOrderInput | SortOrder
    creePar?: SortOrderInput | SortOrder
    utilisateurCreateur?: UtilisateurOrderByWithRelationInput
    dossierMedical?: DossierMedicalOrderByWithRelationInput
    suivisMedicaux?: SuiviMedicalOrderByRelationAggregateInput
  }

  export type FichierConsultationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FichierConsultationWhereInput | FichierConsultationWhereInput[]
    OR?: FichierConsultationWhereInput[]
    NOT?: FichierConsultationWhereInput | FichierConsultationWhereInput[]
    dossierId?: IntFilter<"FichierConsultation"> | number
    motifConsultation?: StringFilter<"FichierConsultation"> | string
    diagnostic?: StringNullableFilter<"FichierConsultation"> | string | null
    prescriptions?: StringNullableFilter<"FichierConsultation"> | string | null
    observations?: StringNullableFilter<"FichierConsultation"> | string | null
    typeConsultation?: EnumTypeConsultationEnumFilter<"FichierConsultation"> | $Enums.TypeConsultationEnum
    dateConsultation?: DateTimeNullableFilter<"FichierConsultation"> | Date | string | null
    creePar?: IntNullableFilter<"FichierConsultation"> | number | null
    utilisateurCreateur?: XOR<UtilisateurNullableScalarRelationFilter, UtilisateurWhereInput> | null
    dossierMedical?: XOR<DossierMedicalScalarRelationFilter, DossierMedicalWhereInput>
    suivisMedicaux?: SuiviMedicalListRelationFilter
  }, "id">

  export type FichierConsultationOrderByWithAggregationInput = {
    id?: SortOrder
    dossierId?: SortOrder
    motifConsultation?: SortOrder
    diagnostic?: SortOrderInput | SortOrder
    prescriptions?: SortOrderInput | SortOrder
    observations?: SortOrderInput | SortOrder
    typeConsultation?: SortOrder
    dateConsultation?: SortOrderInput | SortOrder
    creePar?: SortOrderInput | SortOrder
    _count?: FichierConsultationCountOrderByAggregateInput
    _avg?: FichierConsultationAvgOrderByAggregateInput
    _max?: FichierConsultationMaxOrderByAggregateInput
    _min?: FichierConsultationMinOrderByAggregateInput
    _sum?: FichierConsultationSumOrderByAggregateInput
  }

  export type FichierConsultationScalarWhereWithAggregatesInput = {
    AND?: FichierConsultationScalarWhereWithAggregatesInput | FichierConsultationScalarWhereWithAggregatesInput[]
    OR?: FichierConsultationScalarWhereWithAggregatesInput[]
    NOT?: FichierConsultationScalarWhereWithAggregatesInput | FichierConsultationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FichierConsultation"> | number
    dossierId?: IntWithAggregatesFilter<"FichierConsultation"> | number
    motifConsultation?: StringWithAggregatesFilter<"FichierConsultation"> | string
    diagnostic?: StringNullableWithAggregatesFilter<"FichierConsultation"> | string | null
    prescriptions?: StringNullableWithAggregatesFilter<"FichierConsultation"> | string | null
    observations?: StringNullableWithAggregatesFilter<"FichierConsultation"> | string | null
    typeConsultation?: EnumTypeConsultationEnumWithAggregatesFilter<"FichierConsultation"> | $Enums.TypeConsultationEnum
    dateConsultation?: DateTimeNullableWithAggregatesFilter<"FichierConsultation"> | Date | string | null
    creePar?: IntNullableWithAggregatesFilter<"FichierConsultation"> | number | null
  }

  export type SuiviMedicalWhereInput = {
    AND?: SuiviMedicalWhereInput | SuiviMedicalWhereInput[]
    OR?: SuiviMedicalWhereInput[]
    NOT?: SuiviMedicalWhereInput | SuiviMedicalWhereInput[]
    id?: IntFilter<"SuiviMedical"> | number
    fichierConsultationId?: IntFilter<"SuiviMedical"> | number
    typeSuivi?: EnumTypeSuiviEnumFilter<"SuiviMedical"> | $Enums.TypeSuiviEnum
    details?: StringNullableFilter<"SuiviMedical"> | string | null
    dateSuivi?: DateTimeFilter<"SuiviMedical"> | Date | string
    fichierConsultation?: XOR<FichierConsultationScalarRelationFilter, FichierConsultationWhereInput>
  }

  export type SuiviMedicalOrderByWithRelationInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
    typeSuivi?: SortOrder
    details?: SortOrderInput | SortOrder
    dateSuivi?: SortOrder
    fichierConsultation?: FichierConsultationOrderByWithRelationInput
  }

  export type SuiviMedicalWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SuiviMedicalWhereInput | SuiviMedicalWhereInput[]
    OR?: SuiviMedicalWhereInput[]
    NOT?: SuiviMedicalWhereInput | SuiviMedicalWhereInput[]
    fichierConsultationId?: IntFilter<"SuiviMedical"> | number
    typeSuivi?: EnumTypeSuiviEnumFilter<"SuiviMedical"> | $Enums.TypeSuiviEnum
    details?: StringNullableFilter<"SuiviMedical"> | string | null
    dateSuivi?: DateTimeFilter<"SuiviMedical"> | Date | string
    fichierConsultation?: XOR<FichierConsultationScalarRelationFilter, FichierConsultationWhereInput>
  }, "id">

  export type SuiviMedicalOrderByWithAggregationInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
    typeSuivi?: SortOrder
    details?: SortOrderInput | SortOrder
    dateSuivi?: SortOrder
    _count?: SuiviMedicalCountOrderByAggregateInput
    _avg?: SuiviMedicalAvgOrderByAggregateInput
    _max?: SuiviMedicalMaxOrderByAggregateInput
    _min?: SuiviMedicalMinOrderByAggregateInput
    _sum?: SuiviMedicalSumOrderByAggregateInput
  }

  export type SuiviMedicalScalarWhereWithAggregatesInput = {
    AND?: SuiviMedicalScalarWhereWithAggregatesInput | SuiviMedicalScalarWhereWithAggregatesInput[]
    OR?: SuiviMedicalScalarWhereWithAggregatesInput[]
    NOT?: SuiviMedicalScalarWhereWithAggregatesInput | SuiviMedicalScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SuiviMedical"> | number
    fichierConsultationId?: IntWithAggregatesFilter<"SuiviMedical"> | number
    typeSuivi?: EnumTypeSuiviEnumWithAggregatesFilter<"SuiviMedical"> | $Enums.TypeSuiviEnum
    details?: StringNullableWithAggregatesFilter<"SuiviMedical"> | string | null
    dateSuivi?: DateTimeWithAggregatesFilter<"SuiviMedical"> | Date | string
  }

  export type GardeWhereInput = {
    AND?: GardeWhereInput | GardeWhereInput[]
    OR?: GardeWhereInput[]
    NOT?: GardeWhereInput | GardeWhereInput[]
    id?: IntFilter<"Garde"> | number
    medecinId?: IntFilter<"Garde"> | number
    dateDebut?: DateTimeFilter<"Garde"> | Date | string
    dateFin?: DateTimeFilter<"Garde"> | Date | string
    typeGarde?: EnumTypeGardeEnumFilter<"Garde"> | $Enums.TypeGardeEnum
    medecin?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type GardeOrderByWithRelationInput = {
    id?: SortOrder
    medecinId?: SortOrder
    dateDebut?: SortOrder
    dateFin?: SortOrder
    typeGarde?: SortOrder
    medecin?: UtilisateurOrderByWithRelationInput
  }

  export type GardeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: GardeWhereInput | GardeWhereInput[]
    OR?: GardeWhereInput[]
    NOT?: GardeWhereInput | GardeWhereInput[]
    medecinId?: IntFilter<"Garde"> | number
    dateDebut?: DateTimeFilter<"Garde"> | Date | string
    dateFin?: DateTimeFilter<"Garde"> | Date | string
    typeGarde?: EnumTypeGardeEnumFilter<"Garde"> | $Enums.TypeGardeEnum
    medecin?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "id">

  export type GardeOrderByWithAggregationInput = {
    id?: SortOrder
    medecinId?: SortOrder
    dateDebut?: SortOrder
    dateFin?: SortOrder
    typeGarde?: SortOrder
    _count?: GardeCountOrderByAggregateInput
    _avg?: GardeAvgOrderByAggregateInput
    _max?: GardeMaxOrderByAggregateInput
    _min?: GardeMinOrderByAggregateInput
    _sum?: GardeSumOrderByAggregateInput
  }

  export type GardeScalarWhereWithAggregatesInput = {
    AND?: GardeScalarWhereWithAggregatesInput | GardeScalarWhereWithAggregatesInput[]
    OR?: GardeScalarWhereWithAggregatesInput[]
    NOT?: GardeScalarWhereWithAggregatesInput | GardeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Garde"> | number
    medecinId?: IntWithAggregatesFilter<"Garde"> | number
    dateDebut?: DateTimeWithAggregatesFilter<"Garde"> | Date | string
    dateFin?: DateTimeWithAggregatesFilter<"Garde"> | Date | string
    typeGarde?: EnumTypeGardeEnumWithAggregatesFilter<"Garde"> | $Enums.TypeGardeEnum
  }

  export type RendezVousWhereInput = {
    AND?: RendezVousWhereInput | RendezVousWhereInput[]
    OR?: RendezVousWhereInput[]
    NOT?: RendezVousWhereInput | RendezVousWhereInput[]
    id?: IntFilter<"RendezVous"> | number
    patientId?: IntFilter<"RendezVous"> | number
    medecinId?: IntFilter<"RendezVous"> | number
    dateHeure?: DateTimeFilter<"RendezVous"> | Date | string
    motif?: StringFilter<"RendezVous"> | string
    statut?: EnumStatutRendezVousFilter<"RendezVous"> | $Enums.StatutRendezVous
    notes?: StringNullableFilter<"RendezVous"> | string | null
    duree?: IntNullableFilter<"RendezVous"> | number | null
    patient?: XOR<PatientScalarRelationFilter, PatientWhereInput>
    medecin?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type RendezVousOrderByWithRelationInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    dateHeure?: SortOrder
    motif?: SortOrder
    statut?: SortOrder
    notes?: SortOrderInput | SortOrder
    duree?: SortOrderInput | SortOrder
    patient?: PatientOrderByWithRelationInput
    medecin?: UtilisateurOrderByWithRelationInput
  }

  export type RendezVousWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: RendezVousWhereInput | RendezVousWhereInput[]
    OR?: RendezVousWhereInput[]
    NOT?: RendezVousWhereInput | RendezVousWhereInput[]
    patientId?: IntFilter<"RendezVous"> | number
    medecinId?: IntFilter<"RendezVous"> | number
    dateHeure?: DateTimeFilter<"RendezVous"> | Date | string
    motif?: StringFilter<"RendezVous"> | string
    statut?: EnumStatutRendezVousFilter<"RendezVous"> | $Enums.StatutRendezVous
    notes?: StringNullableFilter<"RendezVous"> | string | null
    duree?: IntNullableFilter<"RendezVous"> | number | null
    patient?: XOR<PatientScalarRelationFilter, PatientWhereInput>
    medecin?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "id">

  export type RendezVousOrderByWithAggregationInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    dateHeure?: SortOrder
    motif?: SortOrder
    statut?: SortOrder
    notes?: SortOrderInput | SortOrder
    duree?: SortOrderInput | SortOrder
    _count?: RendezVousCountOrderByAggregateInput
    _avg?: RendezVousAvgOrderByAggregateInput
    _max?: RendezVousMaxOrderByAggregateInput
    _min?: RendezVousMinOrderByAggregateInput
    _sum?: RendezVousSumOrderByAggregateInput
  }

  export type RendezVousScalarWhereWithAggregatesInput = {
    AND?: RendezVousScalarWhereWithAggregatesInput | RendezVousScalarWhereWithAggregatesInput[]
    OR?: RendezVousScalarWhereWithAggregatesInput[]
    NOT?: RendezVousScalarWhereWithAggregatesInput | RendezVousScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RendezVous"> | number
    patientId?: IntWithAggregatesFilter<"RendezVous"> | number
    medecinId?: IntWithAggregatesFilter<"RendezVous"> | number
    dateHeure?: DateTimeWithAggregatesFilter<"RendezVous"> | Date | string
    motif?: StringWithAggregatesFilter<"RendezVous"> | string
    statut?: EnumStatutRendezVousWithAggregatesFilter<"RendezVous"> | $Enums.StatutRendezVous
    notes?: StringNullableWithAggregatesFilter<"RendezVous"> | string | null
    duree?: IntNullableWithAggregatesFilter<"RendezVous"> | number | null
  }

  export type HistoriqueActionWhereInput = {
    AND?: HistoriqueActionWhereInput | HistoriqueActionWhereInput[]
    OR?: HistoriqueActionWhereInput[]
    NOT?: HistoriqueActionWhereInput | HistoriqueActionWhereInput[]
    id?: IntFilter<"HistoriqueAction"> | number
    utilisateurId?: IntFilter<"HistoriqueAction"> | number
    type?: EnumActionTypeFilter<"HistoriqueAction"> | $Enums.ActionType
    action?: StringFilter<"HistoriqueAction"> | string
    entityType?: StringNullableFilter<"HistoriqueAction"> | string | null
    entityId?: IntNullableFilter<"HistoriqueAction"> | number | null
    details?: StringNullableFilter<"HistoriqueAction"> | string | null
    dateAction?: DateTimeFilter<"HistoriqueAction"> | Date | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type HistoriqueActionOrderByWithRelationInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    type?: SortOrder
    action?: SortOrder
    entityType?: SortOrderInput | SortOrder
    entityId?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    dateAction?: SortOrder
    utilisateur?: UtilisateurOrderByWithRelationInput
  }

  export type HistoriqueActionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: HistoriqueActionWhereInput | HistoriqueActionWhereInput[]
    OR?: HistoriqueActionWhereInput[]
    NOT?: HistoriqueActionWhereInput | HistoriqueActionWhereInput[]
    utilisateurId?: IntFilter<"HistoriqueAction"> | number
    type?: EnumActionTypeFilter<"HistoriqueAction"> | $Enums.ActionType
    action?: StringFilter<"HistoriqueAction"> | string
    entityType?: StringNullableFilter<"HistoriqueAction"> | string | null
    entityId?: IntNullableFilter<"HistoriqueAction"> | number | null
    details?: StringNullableFilter<"HistoriqueAction"> | string | null
    dateAction?: DateTimeFilter<"HistoriqueAction"> | Date | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "id">

  export type HistoriqueActionOrderByWithAggregationInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    type?: SortOrder
    action?: SortOrder
    entityType?: SortOrderInput | SortOrder
    entityId?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    dateAction?: SortOrder
    _count?: HistoriqueActionCountOrderByAggregateInput
    _avg?: HistoriqueActionAvgOrderByAggregateInput
    _max?: HistoriqueActionMaxOrderByAggregateInput
    _min?: HistoriqueActionMinOrderByAggregateInput
    _sum?: HistoriqueActionSumOrderByAggregateInput
  }

  export type HistoriqueActionScalarWhereWithAggregatesInput = {
    AND?: HistoriqueActionScalarWhereWithAggregatesInput | HistoriqueActionScalarWhereWithAggregatesInput[]
    OR?: HistoriqueActionScalarWhereWithAggregatesInput[]
    NOT?: HistoriqueActionScalarWhereWithAggregatesInput | HistoriqueActionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"HistoriqueAction"> | number
    utilisateurId?: IntWithAggregatesFilter<"HistoriqueAction"> | number
    type?: EnumActionTypeWithAggregatesFilter<"HistoriqueAction"> | $Enums.ActionType
    action?: StringWithAggregatesFilter<"HistoriqueAction"> | string
    entityType?: StringNullableWithAggregatesFilter<"HistoriqueAction"> | string | null
    entityId?: IntNullableWithAggregatesFilter<"HistoriqueAction"> | number | null
    details?: StringNullableWithAggregatesFilter<"HistoriqueAction"> | string | null
    dateAction?: DateTimeWithAggregatesFilter<"HistoriqueAction"> | Date | string
  }

  export type UtilisateurCreateInput = {
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeUncheckedCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUpdateInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUncheckedUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUncheckedUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurCreateManyInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UtilisateurUpdateManyMutationInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UtilisateurUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PatientCreateInput = {
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
    dossierMedical?: DossierMedicalCreateNestedOneWithoutPatientInput
    RendezVous?: RendezVousCreateNestedManyWithoutPatientInput
  }

  export type PatientUncheckedCreateInput = {
    id?: number
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
    dossierMedical?: DossierMedicalUncheckedCreateNestedOneWithoutPatientInput
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutPatientInput
  }

  export type PatientUpdateInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dossierMedical?: DossierMedicalUpdateOneWithoutPatientNestedInput
    RendezVous?: RendezVousUpdateManyWithoutPatientNestedInput
  }

  export type PatientUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dossierMedical?: DossierMedicalUncheckedUpdateOneWithoutPatientNestedInput
    RendezVous?: RendezVousUncheckedUpdateManyWithoutPatientNestedInput
  }

  export type PatientCreateManyInput = {
    id?: number
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
  }

  export type PatientUpdateManyMutationInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PatientUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DossierMedicalCreateInput = {
    dateCreation?: Date | string | null
    utilisateurCreateur?: UtilisateurCreateNestedOneWithoutDossiersCreeesInput
    patient: PatientCreateNestedOneWithoutDossierMedicalInput
    fichiersConsultation?: FichierConsultationCreateNestedManyWithoutDossierMedicalInput
  }

  export type DossierMedicalUncheckedCreateInput = {
    id?: number
    patientId: number
    dateCreation?: Date | string | null
    creePar?: number | null
    fichiersConsultation?: FichierConsultationUncheckedCreateNestedManyWithoutDossierMedicalInput
  }

  export type DossierMedicalUpdateInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurCreateur?: UtilisateurUpdateOneWithoutDossiersCreeesNestedInput
    patient?: PatientUpdateOneRequiredWithoutDossierMedicalNestedInput
    fichiersConsultation?: FichierConsultationUpdateManyWithoutDossierMedicalNestedInput
  }

  export type DossierMedicalUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
    fichiersConsultation?: FichierConsultationUncheckedUpdateManyWithoutDossierMedicalNestedInput
  }

  export type DossierMedicalCreateManyInput = {
    id?: number
    patientId: number
    dateCreation?: Date | string | null
    creePar?: number | null
  }

  export type DossierMedicalUpdateManyMutationInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DossierMedicalUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FichierConsultationCreateInput = {
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    utilisateurCreateur?: UtilisateurCreateNestedOneWithoutConsultationsCreeesInput
    dossierMedical: DossierMedicalCreateNestedOneWithoutFichiersConsultationInput
    suivisMedicaux?: SuiviMedicalCreateNestedManyWithoutFichierConsultationInput
  }

  export type FichierConsultationUncheckedCreateInput = {
    id?: number
    dossierId: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    creePar?: number | null
    suivisMedicaux?: SuiviMedicalUncheckedCreateNestedManyWithoutFichierConsultationInput
  }

  export type FichierConsultationUpdateInput = {
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurCreateur?: UtilisateurUpdateOneWithoutConsultationsCreeesNestedInput
    dossierMedical?: DossierMedicalUpdateOneRequiredWithoutFichiersConsultationNestedInput
    suivisMedicaux?: SuiviMedicalUpdateManyWithoutFichierConsultationNestedInput
  }

  export type FichierConsultationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    dossierId?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
    suivisMedicaux?: SuiviMedicalUncheckedUpdateManyWithoutFichierConsultationNestedInput
  }

  export type FichierConsultationCreateManyInput = {
    id?: number
    dossierId: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    creePar?: number | null
  }

  export type FichierConsultationUpdateManyMutationInput = {
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FichierConsultationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    dossierId?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SuiviMedicalCreateInput = {
    typeSuivi: $Enums.TypeSuiviEnum
    details?: string | null
    dateSuivi: Date | string
    fichierConsultation: FichierConsultationCreateNestedOneWithoutSuivisMedicauxInput
  }

  export type SuiviMedicalUncheckedCreateInput = {
    id?: number
    fichierConsultationId: number
    typeSuivi: $Enums.TypeSuiviEnum
    details?: string | null
    dateSuivi: Date | string
  }

  export type SuiviMedicalUpdateInput = {
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
    fichierConsultation?: FichierConsultationUpdateOneRequiredWithoutSuivisMedicauxNestedInput
  }

  export type SuiviMedicalUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fichierConsultationId?: IntFieldUpdateOperationsInput | number
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SuiviMedicalCreateManyInput = {
    id?: number
    fichierConsultationId: number
    typeSuivi: $Enums.TypeSuiviEnum
    details?: string | null
    dateSuivi: Date | string
  }

  export type SuiviMedicalUpdateManyMutationInput = {
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SuiviMedicalUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fichierConsultationId?: IntFieldUpdateOperationsInput | number
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GardeCreateInput = {
    dateDebut: Date | string
    dateFin: Date | string
    typeGarde: $Enums.TypeGardeEnum
    medecin: UtilisateurCreateNestedOneWithoutGardeInput
  }

  export type GardeUncheckedCreateInput = {
    id?: number
    medecinId: number
    dateDebut: Date | string
    dateFin: Date | string
    typeGarde: $Enums.TypeGardeEnum
  }

  export type GardeUpdateInput = {
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
    medecin?: UtilisateurUpdateOneRequiredWithoutGardeNestedInput
  }

  export type GardeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    medecinId?: IntFieldUpdateOperationsInput | number
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
  }

  export type GardeCreateManyInput = {
    id?: number
    medecinId: number
    dateDebut: Date | string
    dateFin: Date | string
    typeGarde: $Enums.TypeGardeEnum
  }

  export type GardeUpdateManyMutationInput = {
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
  }

  export type GardeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    medecinId?: IntFieldUpdateOperationsInput | number
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
  }

  export type RendezVousCreateInput = {
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
    patient: PatientCreateNestedOneWithoutRendezVousInput
    medecin: UtilisateurCreateNestedOneWithoutRendezVousInput
  }

  export type RendezVousUncheckedCreateInput = {
    id?: number
    patientId: number
    medecinId: number
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
  }

  export type RendezVousUpdateInput = {
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
    patient?: PatientUpdateOneRequiredWithoutRendezVousNestedInput
    medecin?: UtilisateurUpdateOneRequiredWithoutRendezVousNestedInput
  }

  export type RendezVousUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    medecinId?: IntFieldUpdateOperationsInput | number
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RendezVousCreateManyInput = {
    id?: number
    patientId: number
    medecinId: number
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
  }

  export type RendezVousUpdateManyMutationInput = {
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RendezVousUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    medecinId?: IntFieldUpdateOperationsInput | number
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type HistoriqueActionCreateInput = {
    type: $Enums.ActionType
    action: string
    entityType?: string | null
    entityId?: number | null
    details?: string | null
    dateAction?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutHistoriqueActionInput
  }

  export type HistoriqueActionUncheckedCreateInput = {
    id?: number
    utilisateurId: number
    type: $Enums.ActionType
    action: string
    entityType?: string | null
    entityId?: number | null
    details?: string | null
    dateAction?: Date | string
  }

  export type HistoriqueActionUpdateInput = {
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutHistoriqueActionNestedInput
  }

  export type HistoriqueActionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    utilisateurId?: IntFieldUpdateOperationsInput | number
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HistoriqueActionCreateManyInput = {
    id?: number
    utilisateurId: number
    type: $Enums.ActionType
    action: string
    entityType?: string | null
    entityId?: number | null
    details?: string | null
    dateAction?: Date | string
  }

  export type HistoriqueActionUpdateManyMutationInput = {
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HistoriqueActionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    utilisateurId?: IntFieldUpdateOperationsInput | number
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type EnumRoleUtilisateurFilter<$PrismaModel = never> = {
    equals?: $Enums.RoleUtilisateur | EnumRoleUtilisateurFieldRefInput<$PrismaModel>
    in?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    notIn?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleUtilisateurFilter<$PrismaModel> | $Enums.RoleUtilisateur
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type DossierMedicalListRelationFilter = {
    every?: DossierMedicalWhereInput
    some?: DossierMedicalWhereInput
    none?: DossierMedicalWhereInput
  }

  export type FichierConsultationListRelationFilter = {
    every?: FichierConsultationWhereInput
    some?: FichierConsultationWhereInput
    none?: FichierConsultationWhereInput
  }

  export type GardeListRelationFilter = {
    every?: GardeWhereInput
    some?: GardeWhereInput
    none?: GardeWhereInput
  }

  export type RendezVousListRelationFilter = {
    every?: RendezVousWhereInput
    some?: RendezVousWhereInput
    none?: RendezVousWhereInput
  }

  export type HistoriqueActionListRelationFilter = {
    every?: HistoriqueActionWhereInput
    some?: HistoriqueActionWhereInput
    none?: HistoriqueActionWhereInput
  }

  export type DossierMedicalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FichierConsultationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GardeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RendezVousOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HistoriqueActionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UtilisateurCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    email?: SortOrder
    mot_de_passe?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UtilisateurMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    email?: SortOrder
    mot_de_passe?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    email?: SortOrder
    mot_de_passe?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type EnumRoleUtilisateurWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RoleUtilisateur | EnumRoleUtilisateurFieldRefInput<$PrismaModel>
    in?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    notIn?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleUtilisateurWithAggregatesFilter<$PrismaModel> | $Enums.RoleUtilisateur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleUtilisateurFilter<$PrismaModel>
    _max?: NestedEnumRoleUtilisateurFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type DossierMedicalNullableScalarRelationFilter = {
    is?: DossierMedicalWhereInput | null
    isNot?: DossierMedicalWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PatientCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    dateNaissance?: SortOrder
    sexe?: SortOrder
    adresse?: SortOrder
    dateCreation?: SortOrder
  }

  export type PatientAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PatientMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    dateNaissance?: SortOrder
    sexe?: SortOrder
    adresse?: SortOrder
    dateCreation?: SortOrder
  }

  export type PatientMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    prenom?: SortOrder
    dateNaissance?: SortOrder
    sexe?: SortOrder
    adresse?: SortOrder
    dateCreation?: SortOrder
  }

  export type PatientSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type UtilisateurNullableScalarRelationFilter = {
    is?: UtilisateurWhereInput | null
    isNot?: UtilisateurWhereInput | null
  }

  export type PatientScalarRelationFilter = {
    is?: PatientWhereInput
    isNot?: PatientWhereInput
  }

  export type DossierMedicalCountOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    dateCreation?: SortOrder
    creePar?: SortOrder
  }

  export type DossierMedicalAvgOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    creePar?: SortOrder
  }

  export type DossierMedicalMaxOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    dateCreation?: SortOrder
    creePar?: SortOrder
  }

  export type DossierMedicalMinOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    dateCreation?: SortOrder
    creePar?: SortOrder
  }

  export type DossierMedicalSumOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    creePar?: SortOrder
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

  export type EnumTypeConsultationEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeConsultationEnum | EnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeConsultationEnumFilter<$PrismaModel> | $Enums.TypeConsultationEnum
  }

  export type DossierMedicalScalarRelationFilter = {
    is?: DossierMedicalWhereInput
    isNot?: DossierMedicalWhereInput
  }

  export type SuiviMedicalListRelationFilter = {
    every?: SuiviMedicalWhereInput
    some?: SuiviMedicalWhereInput
    none?: SuiviMedicalWhereInput
  }

  export type SuiviMedicalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FichierConsultationCountOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    motifConsultation?: SortOrder
    diagnostic?: SortOrder
    prescriptions?: SortOrder
    observations?: SortOrder
    typeConsultation?: SortOrder
    dateConsultation?: SortOrder
    creePar?: SortOrder
  }

  export type FichierConsultationAvgOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    creePar?: SortOrder
  }

  export type FichierConsultationMaxOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    motifConsultation?: SortOrder
    diagnostic?: SortOrder
    prescriptions?: SortOrder
    observations?: SortOrder
    typeConsultation?: SortOrder
    dateConsultation?: SortOrder
    creePar?: SortOrder
  }

  export type FichierConsultationMinOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    motifConsultation?: SortOrder
    diagnostic?: SortOrder
    prescriptions?: SortOrder
    observations?: SortOrder
    typeConsultation?: SortOrder
    dateConsultation?: SortOrder
    creePar?: SortOrder
  }

  export type FichierConsultationSumOrderByAggregateInput = {
    id?: SortOrder
    dossierId?: SortOrder
    creePar?: SortOrder
  }

  export type EnumTypeConsultationEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeConsultationEnum | EnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeConsultationEnumWithAggregatesFilter<$PrismaModel> | $Enums.TypeConsultationEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeConsultationEnumFilter<$PrismaModel>
    _max?: NestedEnumTypeConsultationEnumFilter<$PrismaModel>
  }

  export type EnumTypeSuiviEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeSuiviEnum | EnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeSuiviEnumFilter<$PrismaModel> | $Enums.TypeSuiviEnum
  }

  export type FichierConsultationScalarRelationFilter = {
    is?: FichierConsultationWhereInput
    isNot?: FichierConsultationWhereInput
  }

  export type SuiviMedicalCountOrderByAggregateInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
    typeSuivi?: SortOrder
    details?: SortOrder
    dateSuivi?: SortOrder
  }

  export type SuiviMedicalAvgOrderByAggregateInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
  }

  export type SuiviMedicalMaxOrderByAggregateInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
    typeSuivi?: SortOrder
    details?: SortOrder
    dateSuivi?: SortOrder
  }

  export type SuiviMedicalMinOrderByAggregateInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
    typeSuivi?: SortOrder
    details?: SortOrder
    dateSuivi?: SortOrder
  }

  export type SuiviMedicalSumOrderByAggregateInput = {
    id?: SortOrder
    fichierConsultationId?: SortOrder
  }

  export type EnumTypeSuiviEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeSuiviEnum | EnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeSuiviEnumWithAggregatesFilter<$PrismaModel> | $Enums.TypeSuiviEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeSuiviEnumFilter<$PrismaModel>
    _max?: NestedEnumTypeSuiviEnumFilter<$PrismaModel>
  }

  export type EnumTypeGardeEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeGardeEnum | EnumTypeGardeEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeGardeEnumFilter<$PrismaModel> | $Enums.TypeGardeEnum
  }

  export type UtilisateurScalarRelationFilter = {
    is?: UtilisateurWhereInput
    isNot?: UtilisateurWhereInput
  }

  export type GardeCountOrderByAggregateInput = {
    id?: SortOrder
    medecinId?: SortOrder
    dateDebut?: SortOrder
    dateFin?: SortOrder
    typeGarde?: SortOrder
  }

  export type GardeAvgOrderByAggregateInput = {
    id?: SortOrder
    medecinId?: SortOrder
  }

  export type GardeMaxOrderByAggregateInput = {
    id?: SortOrder
    medecinId?: SortOrder
    dateDebut?: SortOrder
    dateFin?: SortOrder
    typeGarde?: SortOrder
  }

  export type GardeMinOrderByAggregateInput = {
    id?: SortOrder
    medecinId?: SortOrder
    dateDebut?: SortOrder
    dateFin?: SortOrder
    typeGarde?: SortOrder
  }

  export type GardeSumOrderByAggregateInput = {
    id?: SortOrder
    medecinId?: SortOrder
  }

  export type EnumTypeGardeEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeGardeEnum | EnumTypeGardeEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeGardeEnumWithAggregatesFilter<$PrismaModel> | $Enums.TypeGardeEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeGardeEnumFilter<$PrismaModel>
    _max?: NestedEnumTypeGardeEnumFilter<$PrismaModel>
  }

  export type EnumStatutRendezVousFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutRendezVous | EnumStatutRendezVousFieldRefInput<$PrismaModel>
    in?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutRendezVousFilter<$PrismaModel> | $Enums.StatutRendezVous
  }

  export type RendezVousCountOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    dateHeure?: SortOrder
    motif?: SortOrder
    statut?: SortOrder
    notes?: SortOrder
    duree?: SortOrder
  }

  export type RendezVousAvgOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    duree?: SortOrder
  }

  export type RendezVousMaxOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    dateHeure?: SortOrder
    motif?: SortOrder
    statut?: SortOrder
    notes?: SortOrder
    duree?: SortOrder
  }

  export type RendezVousMinOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    dateHeure?: SortOrder
    motif?: SortOrder
    statut?: SortOrder
    notes?: SortOrder
    duree?: SortOrder
  }

  export type RendezVousSumOrderByAggregateInput = {
    id?: SortOrder
    patientId?: SortOrder
    medecinId?: SortOrder
    duree?: SortOrder
  }

  export type EnumStatutRendezVousWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutRendezVous | EnumStatutRendezVousFieldRefInput<$PrismaModel>
    in?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutRendezVousWithAggregatesFilter<$PrismaModel> | $Enums.StatutRendezVous
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutRendezVousFilter<$PrismaModel>
    _max?: NestedEnumStatutRendezVousFilter<$PrismaModel>
  }

  export type EnumActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ActionType | EnumActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumActionTypeFilter<$PrismaModel> | $Enums.ActionType
  }

  export type HistoriqueActionCountOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    type?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    details?: SortOrder
    dateAction?: SortOrder
  }

  export type HistoriqueActionAvgOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    entityId?: SortOrder
  }

  export type HistoriqueActionMaxOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    type?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    details?: SortOrder
    dateAction?: SortOrder
  }

  export type HistoriqueActionMinOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    type?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    details?: SortOrder
    dateAction?: SortOrder
  }

  export type HistoriqueActionSumOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    entityId?: SortOrder
  }

  export type EnumActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ActionType | EnumActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.ActionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumActionTypeFilter<$PrismaModel>
    _max?: NestedEnumActionTypeFilter<$PrismaModel>
  }

  export type DossierMedicalCreateNestedManyWithoutUtilisateurCreateurInput = {
    create?: XOR<DossierMedicalCreateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput> | DossierMedicalCreateWithoutUtilisateurCreateurInput[] | DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput | DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput[]
    createMany?: DossierMedicalCreateManyUtilisateurCreateurInputEnvelope
    connect?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
  }

  export type FichierConsultationCreateNestedManyWithoutUtilisateurCreateurInput = {
    create?: XOR<FichierConsultationCreateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput> | FichierConsultationCreateWithoutUtilisateurCreateurInput[] | FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput | FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput[]
    createMany?: FichierConsultationCreateManyUtilisateurCreateurInputEnvelope
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
  }

  export type GardeCreateNestedManyWithoutMedecinInput = {
    create?: XOR<GardeCreateWithoutMedecinInput, GardeUncheckedCreateWithoutMedecinInput> | GardeCreateWithoutMedecinInput[] | GardeUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: GardeCreateOrConnectWithoutMedecinInput | GardeCreateOrConnectWithoutMedecinInput[]
    createMany?: GardeCreateManyMedecinInputEnvelope
    connect?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
  }

  export type RendezVousCreateNestedManyWithoutMedecinInput = {
    create?: XOR<RendezVousCreateWithoutMedecinInput, RendezVousUncheckedCreateWithoutMedecinInput> | RendezVousCreateWithoutMedecinInput[] | RendezVousUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutMedecinInput | RendezVousCreateOrConnectWithoutMedecinInput[]
    createMany?: RendezVousCreateManyMedecinInputEnvelope
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
  }

  export type HistoriqueActionCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<HistoriqueActionCreateWithoutUtilisateurInput, HistoriqueActionUncheckedCreateWithoutUtilisateurInput> | HistoriqueActionCreateWithoutUtilisateurInput[] | HistoriqueActionUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: HistoriqueActionCreateOrConnectWithoutUtilisateurInput | HistoriqueActionCreateOrConnectWithoutUtilisateurInput[]
    createMany?: HistoriqueActionCreateManyUtilisateurInputEnvelope
    connect?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
  }

  export type DossierMedicalUncheckedCreateNestedManyWithoutUtilisateurCreateurInput = {
    create?: XOR<DossierMedicalCreateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput> | DossierMedicalCreateWithoutUtilisateurCreateurInput[] | DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput | DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput[]
    createMany?: DossierMedicalCreateManyUtilisateurCreateurInputEnvelope
    connect?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
  }

  export type FichierConsultationUncheckedCreateNestedManyWithoutUtilisateurCreateurInput = {
    create?: XOR<FichierConsultationCreateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput> | FichierConsultationCreateWithoutUtilisateurCreateurInput[] | FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput | FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput[]
    createMany?: FichierConsultationCreateManyUtilisateurCreateurInputEnvelope
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
  }

  export type GardeUncheckedCreateNestedManyWithoutMedecinInput = {
    create?: XOR<GardeCreateWithoutMedecinInput, GardeUncheckedCreateWithoutMedecinInput> | GardeCreateWithoutMedecinInput[] | GardeUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: GardeCreateOrConnectWithoutMedecinInput | GardeCreateOrConnectWithoutMedecinInput[]
    createMany?: GardeCreateManyMedecinInputEnvelope
    connect?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
  }

  export type RendezVousUncheckedCreateNestedManyWithoutMedecinInput = {
    create?: XOR<RendezVousCreateWithoutMedecinInput, RendezVousUncheckedCreateWithoutMedecinInput> | RendezVousCreateWithoutMedecinInput[] | RendezVousUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutMedecinInput | RendezVousCreateOrConnectWithoutMedecinInput[]
    createMany?: RendezVousCreateManyMedecinInputEnvelope
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
  }

  export type HistoriqueActionUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<HistoriqueActionCreateWithoutUtilisateurInput, HistoriqueActionUncheckedCreateWithoutUtilisateurInput> | HistoriqueActionCreateWithoutUtilisateurInput[] | HistoriqueActionUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: HistoriqueActionCreateOrConnectWithoutUtilisateurInput | HistoriqueActionCreateOrConnectWithoutUtilisateurInput[]
    createMany?: HistoriqueActionCreateManyUtilisateurInputEnvelope
    connect?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleUtilisateurFieldUpdateOperationsInput = {
    set?: $Enums.RoleUtilisateur
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type DossierMedicalUpdateManyWithoutUtilisateurCreateurNestedInput = {
    create?: XOR<DossierMedicalCreateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput> | DossierMedicalCreateWithoutUtilisateurCreateurInput[] | DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput | DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput[]
    upsert?: DossierMedicalUpsertWithWhereUniqueWithoutUtilisateurCreateurInput | DossierMedicalUpsertWithWhereUniqueWithoutUtilisateurCreateurInput[]
    createMany?: DossierMedicalCreateManyUtilisateurCreateurInputEnvelope
    set?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    disconnect?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    delete?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    connect?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    update?: DossierMedicalUpdateWithWhereUniqueWithoutUtilisateurCreateurInput | DossierMedicalUpdateWithWhereUniqueWithoutUtilisateurCreateurInput[]
    updateMany?: DossierMedicalUpdateManyWithWhereWithoutUtilisateurCreateurInput | DossierMedicalUpdateManyWithWhereWithoutUtilisateurCreateurInput[]
    deleteMany?: DossierMedicalScalarWhereInput | DossierMedicalScalarWhereInput[]
  }

  export type FichierConsultationUpdateManyWithoutUtilisateurCreateurNestedInput = {
    create?: XOR<FichierConsultationCreateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput> | FichierConsultationCreateWithoutUtilisateurCreateurInput[] | FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput | FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput[]
    upsert?: FichierConsultationUpsertWithWhereUniqueWithoutUtilisateurCreateurInput | FichierConsultationUpsertWithWhereUniqueWithoutUtilisateurCreateurInput[]
    createMany?: FichierConsultationCreateManyUtilisateurCreateurInputEnvelope
    set?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    disconnect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    delete?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    update?: FichierConsultationUpdateWithWhereUniqueWithoutUtilisateurCreateurInput | FichierConsultationUpdateWithWhereUniqueWithoutUtilisateurCreateurInput[]
    updateMany?: FichierConsultationUpdateManyWithWhereWithoutUtilisateurCreateurInput | FichierConsultationUpdateManyWithWhereWithoutUtilisateurCreateurInput[]
    deleteMany?: FichierConsultationScalarWhereInput | FichierConsultationScalarWhereInput[]
  }

  export type GardeUpdateManyWithoutMedecinNestedInput = {
    create?: XOR<GardeCreateWithoutMedecinInput, GardeUncheckedCreateWithoutMedecinInput> | GardeCreateWithoutMedecinInput[] | GardeUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: GardeCreateOrConnectWithoutMedecinInput | GardeCreateOrConnectWithoutMedecinInput[]
    upsert?: GardeUpsertWithWhereUniqueWithoutMedecinInput | GardeUpsertWithWhereUniqueWithoutMedecinInput[]
    createMany?: GardeCreateManyMedecinInputEnvelope
    set?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    disconnect?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    delete?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    connect?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    update?: GardeUpdateWithWhereUniqueWithoutMedecinInput | GardeUpdateWithWhereUniqueWithoutMedecinInput[]
    updateMany?: GardeUpdateManyWithWhereWithoutMedecinInput | GardeUpdateManyWithWhereWithoutMedecinInput[]
    deleteMany?: GardeScalarWhereInput | GardeScalarWhereInput[]
  }

  export type RendezVousUpdateManyWithoutMedecinNestedInput = {
    create?: XOR<RendezVousCreateWithoutMedecinInput, RendezVousUncheckedCreateWithoutMedecinInput> | RendezVousCreateWithoutMedecinInput[] | RendezVousUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutMedecinInput | RendezVousCreateOrConnectWithoutMedecinInput[]
    upsert?: RendezVousUpsertWithWhereUniqueWithoutMedecinInput | RendezVousUpsertWithWhereUniqueWithoutMedecinInput[]
    createMany?: RendezVousCreateManyMedecinInputEnvelope
    set?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    disconnect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    delete?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    update?: RendezVousUpdateWithWhereUniqueWithoutMedecinInput | RendezVousUpdateWithWhereUniqueWithoutMedecinInput[]
    updateMany?: RendezVousUpdateManyWithWhereWithoutMedecinInput | RendezVousUpdateManyWithWhereWithoutMedecinInput[]
    deleteMany?: RendezVousScalarWhereInput | RendezVousScalarWhereInput[]
  }

  export type HistoriqueActionUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<HistoriqueActionCreateWithoutUtilisateurInput, HistoriqueActionUncheckedCreateWithoutUtilisateurInput> | HistoriqueActionCreateWithoutUtilisateurInput[] | HistoriqueActionUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: HistoriqueActionCreateOrConnectWithoutUtilisateurInput | HistoriqueActionCreateOrConnectWithoutUtilisateurInput[]
    upsert?: HistoriqueActionUpsertWithWhereUniqueWithoutUtilisateurInput | HistoriqueActionUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: HistoriqueActionCreateManyUtilisateurInputEnvelope
    set?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    disconnect?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    delete?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    connect?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    update?: HistoriqueActionUpdateWithWhereUniqueWithoutUtilisateurInput | HistoriqueActionUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: HistoriqueActionUpdateManyWithWhereWithoutUtilisateurInput | HistoriqueActionUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: HistoriqueActionScalarWhereInput | HistoriqueActionScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput = {
    create?: XOR<DossierMedicalCreateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput> | DossierMedicalCreateWithoutUtilisateurCreateurInput[] | DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput | DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput[]
    upsert?: DossierMedicalUpsertWithWhereUniqueWithoutUtilisateurCreateurInput | DossierMedicalUpsertWithWhereUniqueWithoutUtilisateurCreateurInput[]
    createMany?: DossierMedicalCreateManyUtilisateurCreateurInputEnvelope
    set?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    disconnect?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    delete?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    connect?: DossierMedicalWhereUniqueInput | DossierMedicalWhereUniqueInput[]
    update?: DossierMedicalUpdateWithWhereUniqueWithoutUtilisateurCreateurInput | DossierMedicalUpdateWithWhereUniqueWithoutUtilisateurCreateurInput[]
    updateMany?: DossierMedicalUpdateManyWithWhereWithoutUtilisateurCreateurInput | DossierMedicalUpdateManyWithWhereWithoutUtilisateurCreateurInput[]
    deleteMany?: DossierMedicalScalarWhereInput | DossierMedicalScalarWhereInput[]
  }

  export type FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput = {
    create?: XOR<FichierConsultationCreateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput> | FichierConsultationCreateWithoutUtilisateurCreateurInput[] | FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput | FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput[]
    upsert?: FichierConsultationUpsertWithWhereUniqueWithoutUtilisateurCreateurInput | FichierConsultationUpsertWithWhereUniqueWithoutUtilisateurCreateurInput[]
    createMany?: FichierConsultationCreateManyUtilisateurCreateurInputEnvelope
    set?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    disconnect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    delete?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    update?: FichierConsultationUpdateWithWhereUniqueWithoutUtilisateurCreateurInput | FichierConsultationUpdateWithWhereUniqueWithoutUtilisateurCreateurInput[]
    updateMany?: FichierConsultationUpdateManyWithWhereWithoutUtilisateurCreateurInput | FichierConsultationUpdateManyWithWhereWithoutUtilisateurCreateurInput[]
    deleteMany?: FichierConsultationScalarWhereInput | FichierConsultationScalarWhereInput[]
  }

  export type GardeUncheckedUpdateManyWithoutMedecinNestedInput = {
    create?: XOR<GardeCreateWithoutMedecinInput, GardeUncheckedCreateWithoutMedecinInput> | GardeCreateWithoutMedecinInput[] | GardeUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: GardeCreateOrConnectWithoutMedecinInput | GardeCreateOrConnectWithoutMedecinInput[]
    upsert?: GardeUpsertWithWhereUniqueWithoutMedecinInput | GardeUpsertWithWhereUniqueWithoutMedecinInput[]
    createMany?: GardeCreateManyMedecinInputEnvelope
    set?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    disconnect?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    delete?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    connect?: GardeWhereUniqueInput | GardeWhereUniqueInput[]
    update?: GardeUpdateWithWhereUniqueWithoutMedecinInput | GardeUpdateWithWhereUniqueWithoutMedecinInput[]
    updateMany?: GardeUpdateManyWithWhereWithoutMedecinInput | GardeUpdateManyWithWhereWithoutMedecinInput[]
    deleteMany?: GardeScalarWhereInput | GardeScalarWhereInput[]
  }

  export type RendezVousUncheckedUpdateManyWithoutMedecinNestedInput = {
    create?: XOR<RendezVousCreateWithoutMedecinInput, RendezVousUncheckedCreateWithoutMedecinInput> | RendezVousCreateWithoutMedecinInput[] | RendezVousUncheckedCreateWithoutMedecinInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutMedecinInput | RendezVousCreateOrConnectWithoutMedecinInput[]
    upsert?: RendezVousUpsertWithWhereUniqueWithoutMedecinInput | RendezVousUpsertWithWhereUniqueWithoutMedecinInput[]
    createMany?: RendezVousCreateManyMedecinInputEnvelope
    set?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    disconnect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    delete?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    update?: RendezVousUpdateWithWhereUniqueWithoutMedecinInput | RendezVousUpdateWithWhereUniqueWithoutMedecinInput[]
    updateMany?: RendezVousUpdateManyWithWhereWithoutMedecinInput | RendezVousUpdateManyWithWhereWithoutMedecinInput[]
    deleteMany?: RendezVousScalarWhereInput | RendezVousScalarWhereInput[]
  }

  export type HistoriqueActionUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<HistoriqueActionCreateWithoutUtilisateurInput, HistoriqueActionUncheckedCreateWithoutUtilisateurInput> | HistoriqueActionCreateWithoutUtilisateurInput[] | HistoriqueActionUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: HistoriqueActionCreateOrConnectWithoutUtilisateurInput | HistoriqueActionCreateOrConnectWithoutUtilisateurInput[]
    upsert?: HistoriqueActionUpsertWithWhereUniqueWithoutUtilisateurInput | HistoriqueActionUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: HistoriqueActionCreateManyUtilisateurInputEnvelope
    set?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    disconnect?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    delete?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    connect?: HistoriqueActionWhereUniqueInput | HistoriqueActionWhereUniqueInput[]
    update?: HistoriqueActionUpdateWithWhereUniqueWithoutUtilisateurInput | HistoriqueActionUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: HistoriqueActionUpdateManyWithWhereWithoutUtilisateurInput | HistoriqueActionUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: HistoriqueActionScalarWhereInput | HistoriqueActionScalarWhereInput[]
  }

  export type DossierMedicalCreateNestedOneWithoutPatientInput = {
    create?: XOR<DossierMedicalCreateWithoutPatientInput, DossierMedicalUncheckedCreateWithoutPatientInput>
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutPatientInput
    connect?: DossierMedicalWhereUniqueInput
  }

  export type RendezVousCreateNestedManyWithoutPatientInput = {
    create?: XOR<RendezVousCreateWithoutPatientInput, RendezVousUncheckedCreateWithoutPatientInput> | RendezVousCreateWithoutPatientInput[] | RendezVousUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutPatientInput | RendezVousCreateOrConnectWithoutPatientInput[]
    createMany?: RendezVousCreateManyPatientInputEnvelope
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
  }

  export type DossierMedicalUncheckedCreateNestedOneWithoutPatientInput = {
    create?: XOR<DossierMedicalCreateWithoutPatientInput, DossierMedicalUncheckedCreateWithoutPatientInput>
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutPatientInput
    connect?: DossierMedicalWhereUniqueInput
  }

  export type RendezVousUncheckedCreateNestedManyWithoutPatientInput = {
    create?: XOR<RendezVousCreateWithoutPatientInput, RendezVousUncheckedCreateWithoutPatientInput> | RendezVousCreateWithoutPatientInput[] | RendezVousUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutPatientInput | RendezVousCreateOrConnectWithoutPatientInput[]
    createMany?: RendezVousCreateManyPatientInputEnvelope
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DossierMedicalUpdateOneWithoutPatientNestedInput = {
    create?: XOR<DossierMedicalCreateWithoutPatientInput, DossierMedicalUncheckedCreateWithoutPatientInput>
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutPatientInput
    upsert?: DossierMedicalUpsertWithoutPatientInput
    disconnect?: DossierMedicalWhereInput | boolean
    delete?: DossierMedicalWhereInput | boolean
    connect?: DossierMedicalWhereUniqueInput
    update?: XOR<XOR<DossierMedicalUpdateToOneWithWhereWithoutPatientInput, DossierMedicalUpdateWithoutPatientInput>, DossierMedicalUncheckedUpdateWithoutPatientInput>
  }

  export type RendezVousUpdateManyWithoutPatientNestedInput = {
    create?: XOR<RendezVousCreateWithoutPatientInput, RendezVousUncheckedCreateWithoutPatientInput> | RendezVousCreateWithoutPatientInput[] | RendezVousUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutPatientInput | RendezVousCreateOrConnectWithoutPatientInput[]
    upsert?: RendezVousUpsertWithWhereUniqueWithoutPatientInput | RendezVousUpsertWithWhereUniqueWithoutPatientInput[]
    createMany?: RendezVousCreateManyPatientInputEnvelope
    set?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    disconnect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    delete?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    update?: RendezVousUpdateWithWhereUniqueWithoutPatientInput | RendezVousUpdateWithWhereUniqueWithoutPatientInput[]
    updateMany?: RendezVousUpdateManyWithWhereWithoutPatientInput | RendezVousUpdateManyWithWhereWithoutPatientInput[]
    deleteMany?: RendezVousScalarWhereInput | RendezVousScalarWhereInput[]
  }

  export type DossierMedicalUncheckedUpdateOneWithoutPatientNestedInput = {
    create?: XOR<DossierMedicalCreateWithoutPatientInput, DossierMedicalUncheckedCreateWithoutPatientInput>
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutPatientInput
    upsert?: DossierMedicalUpsertWithoutPatientInput
    disconnect?: DossierMedicalWhereInput | boolean
    delete?: DossierMedicalWhereInput | boolean
    connect?: DossierMedicalWhereUniqueInput
    update?: XOR<XOR<DossierMedicalUpdateToOneWithWhereWithoutPatientInput, DossierMedicalUpdateWithoutPatientInput>, DossierMedicalUncheckedUpdateWithoutPatientInput>
  }

  export type RendezVousUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: XOR<RendezVousCreateWithoutPatientInput, RendezVousUncheckedCreateWithoutPatientInput> | RendezVousCreateWithoutPatientInput[] | RendezVousUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: RendezVousCreateOrConnectWithoutPatientInput | RendezVousCreateOrConnectWithoutPatientInput[]
    upsert?: RendezVousUpsertWithWhereUniqueWithoutPatientInput | RendezVousUpsertWithWhereUniqueWithoutPatientInput[]
    createMany?: RendezVousCreateManyPatientInputEnvelope
    set?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    disconnect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    delete?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    connect?: RendezVousWhereUniqueInput | RendezVousWhereUniqueInput[]
    update?: RendezVousUpdateWithWhereUniqueWithoutPatientInput | RendezVousUpdateWithWhereUniqueWithoutPatientInput[]
    updateMany?: RendezVousUpdateManyWithWhereWithoutPatientInput | RendezVousUpdateManyWithWhereWithoutPatientInput[]
    deleteMany?: RendezVousScalarWhereInput | RendezVousScalarWhereInput[]
  }

  export type UtilisateurCreateNestedOneWithoutDossiersCreeesInput = {
    create?: XOR<UtilisateurCreateWithoutDossiersCreeesInput, UtilisateurUncheckedCreateWithoutDossiersCreeesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutDossiersCreeesInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type PatientCreateNestedOneWithoutDossierMedicalInput = {
    create?: XOR<PatientCreateWithoutDossierMedicalInput, PatientUncheckedCreateWithoutDossierMedicalInput>
    connectOrCreate?: PatientCreateOrConnectWithoutDossierMedicalInput
    connect?: PatientWhereUniqueInput
  }

  export type FichierConsultationCreateNestedManyWithoutDossierMedicalInput = {
    create?: XOR<FichierConsultationCreateWithoutDossierMedicalInput, FichierConsultationUncheckedCreateWithoutDossierMedicalInput> | FichierConsultationCreateWithoutDossierMedicalInput[] | FichierConsultationUncheckedCreateWithoutDossierMedicalInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutDossierMedicalInput | FichierConsultationCreateOrConnectWithoutDossierMedicalInput[]
    createMany?: FichierConsultationCreateManyDossierMedicalInputEnvelope
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
  }

  export type FichierConsultationUncheckedCreateNestedManyWithoutDossierMedicalInput = {
    create?: XOR<FichierConsultationCreateWithoutDossierMedicalInput, FichierConsultationUncheckedCreateWithoutDossierMedicalInput> | FichierConsultationCreateWithoutDossierMedicalInput[] | FichierConsultationUncheckedCreateWithoutDossierMedicalInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutDossierMedicalInput | FichierConsultationCreateOrConnectWithoutDossierMedicalInput[]
    createMany?: FichierConsultationCreateManyDossierMedicalInputEnvelope
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
  }

  export type UtilisateurUpdateOneWithoutDossiersCreeesNestedInput = {
    create?: XOR<UtilisateurCreateWithoutDossiersCreeesInput, UtilisateurUncheckedCreateWithoutDossiersCreeesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutDossiersCreeesInput
    upsert?: UtilisateurUpsertWithoutDossiersCreeesInput
    disconnect?: UtilisateurWhereInput | boolean
    delete?: UtilisateurWhereInput | boolean
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutDossiersCreeesInput, UtilisateurUpdateWithoutDossiersCreeesInput>, UtilisateurUncheckedUpdateWithoutDossiersCreeesInput>
  }

  export type PatientUpdateOneRequiredWithoutDossierMedicalNestedInput = {
    create?: XOR<PatientCreateWithoutDossierMedicalInput, PatientUncheckedCreateWithoutDossierMedicalInput>
    connectOrCreate?: PatientCreateOrConnectWithoutDossierMedicalInput
    upsert?: PatientUpsertWithoutDossierMedicalInput
    connect?: PatientWhereUniqueInput
    update?: XOR<XOR<PatientUpdateToOneWithWhereWithoutDossierMedicalInput, PatientUpdateWithoutDossierMedicalInput>, PatientUncheckedUpdateWithoutDossierMedicalInput>
  }

  export type FichierConsultationUpdateManyWithoutDossierMedicalNestedInput = {
    create?: XOR<FichierConsultationCreateWithoutDossierMedicalInput, FichierConsultationUncheckedCreateWithoutDossierMedicalInput> | FichierConsultationCreateWithoutDossierMedicalInput[] | FichierConsultationUncheckedCreateWithoutDossierMedicalInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutDossierMedicalInput | FichierConsultationCreateOrConnectWithoutDossierMedicalInput[]
    upsert?: FichierConsultationUpsertWithWhereUniqueWithoutDossierMedicalInput | FichierConsultationUpsertWithWhereUniqueWithoutDossierMedicalInput[]
    createMany?: FichierConsultationCreateManyDossierMedicalInputEnvelope
    set?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    disconnect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    delete?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    update?: FichierConsultationUpdateWithWhereUniqueWithoutDossierMedicalInput | FichierConsultationUpdateWithWhereUniqueWithoutDossierMedicalInput[]
    updateMany?: FichierConsultationUpdateManyWithWhereWithoutDossierMedicalInput | FichierConsultationUpdateManyWithWhereWithoutDossierMedicalInput[]
    deleteMany?: FichierConsultationScalarWhereInput | FichierConsultationScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FichierConsultationUncheckedUpdateManyWithoutDossierMedicalNestedInput = {
    create?: XOR<FichierConsultationCreateWithoutDossierMedicalInput, FichierConsultationUncheckedCreateWithoutDossierMedicalInput> | FichierConsultationCreateWithoutDossierMedicalInput[] | FichierConsultationUncheckedCreateWithoutDossierMedicalInput[]
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutDossierMedicalInput | FichierConsultationCreateOrConnectWithoutDossierMedicalInput[]
    upsert?: FichierConsultationUpsertWithWhereUniqueWithoutDossierMedicalInput | FichierConsultationUpsertWithWhereUniqueWithoutDossierMedicalInput[]
    createMany?: FichierConsultationCreateManyDossierMedicalInputEnvelope
    set?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    disconnect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    delete?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    connect?: FichierConsultationWhereUniqueInput | FichierConsultationWhereUniqueInput[]
    update?: FichierConsultationUpdateWithWhereUniqueWithoutDossierMedicalInput | FichierConsultationUpdateWithWhereUniqueWithoutDossierMedicalInput[]
    updateMany?: FichierConsultationUpdateManyWithWhereWithoutDossierMedicalInput | FichierConsultationUpdateManyWithWhereWithoutDossierMedicalInput[]
    deleteMany?: FichierConsultationScalarWhereInput | FichierConsultationScalarWhereInput[]
  }

  export type UtilisateurCreateNestedOneWithoutConsultationsCreeesInput = {
    create?: XOR<UtilisateurCreateWithoutConsultationsCreeesInput, UtilisateurUncheckedCreateWithoutConsultationsCreeesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutConsultationsCreeesInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type DossierMedicalCreateNestedOneWithoutFichiersConsultationInput = {
    create?: XOR<DossierMedicalCreateWithoutFichiersConsultationInput, DossierMedicalUncheckedCreateWithoutFichiersConsultationInput>
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutFichiersConsultationInput
    connect?: DossierMedicalWhereUniqueInput
  }

  export type SuiviMedicalCreateNestedManyWithoutFichierConsultationInput = {
    create?: XOR<SuiviMedicalCreateWithoutFichierConsultationInput, SuiviMedicalUncheckedCreateWithoutFichierConsultationInput> | SuiviMedicalCreateWithoutFichierConsultationInput[] | SuiviMedicalUncheckedCreateWithoutFichierConsultationInput[]
    connectOrCreate?: SuiviMedicalCreateOrConnectWithoutFichierConsultationInput | SuiviMedicalCreateOrConnectWithoutFichierConsultationInput[]
    createMany?: SuiviMedicalCreateManyFichierConsultationInputEnvelope
    connect?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
  }

  export type SuiviMedicalUncheckedCreateNestedManyWithoutFichierConsultationInput = {
    create?: XOR<SuiviMedicalCreateWithoutFichierConsultationInput, SuiviMedicalUncheckedCreateWithoutFichierConsultationInput> | SuiviMedicalCreateWithoutFichierConsultationInput[] | SuiviMedicalUncheckedCreateWithoutFichierConsultationInput[]
    connectOrCreate?: SuiviMedicalCreateOrConnectWithoutFichierConsultationInput | SuiviMedicalCreateOrConnectWithoutFichierConsultationInput[]
    createMany?: SuiviMedicalCreateManyFichierConsultationInputEnvelope
    connect?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
  }

  export type EnumTypeConsultationEnumFieldUpdateOperationsInput = {
    set?: $Enums.TypeConsultationEnum
  }

  export type UtilisateurUpdateOneWithoutConsultationsCreeesNestedInput = {
    create?: XOR<UtilisateurCreateWithoutConsultationsCreeesInput, UtilisateurUncheckedCreateWithoutConsultationsCreeesInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutConsultationsCreeesInput
    upsert?: UtilisateurUpsertWithoutConsultationsCreeesInput
    disconnect?: UtilisateurWhereInput | boolean
    delete?: UtilisateurWhereInput | boolean
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutConsultationsCreeesInput, UtilisateurUpdateWithoutConsultationsCreeesInput>, UtilisateurUncheckedUpdateWithoutConsultationsCreeesInput>
  }

  export type DossierMedicalUpdateOneRequiredWithoutFichiersConsultationNestedInput = {
    create?: XOR<DossierMedicalCreateWithoutFichiersConsultationInput, DossierMedicalUncheckedCreateWithoutFichiersConsultationInput>
    connectOrCreate?: DossierMedicalCreateOrConnectWithoutFichiersConsultationInput
    upsert?: DossierMedicalUpsertWithoutFichiersConsultationInput
    connect?: DossierMedicalWhereUniqueInput
    update?: XOR<XOR<DossierMedicalUpdateToOneWithWhereWithoutFichiersConsultationInput, DossierMedicalUpdateWithoutFichiersConsultationInput>, DossierMedicalUncheckedUpdateWithoutFichiersConsultationInput>
  }

  export type SuiviMedicalUpdateManyWithoutFichierConsultationNestedInput = {
    create?: XOR<SuiviMedicalCreateWithoutFichierConsultationInput, SuiviMedicalUncheckedCreateWithoutFichierConsultationInput> | SuiviMedicalCreateWithoutFichierConsultationInput[] | SuiviMedicalUncheckedCreateWithoutFichierConsultationInput[]
    connectOrCreate?: SuiviMedicalCreateOrConnectWithoutFichierConsultationInput | SuiviMedicalCreateOrConnectWithoutFichierConsultationInput[]
    upsert?: SuiviMedicalUpsertWithWhereUniqueWithoutFichierConsultationInput | SuiviMedicalUpsertWithWhereUniqueWithoutFichierConsultationInput[]
    createMany?: SuiviMedicalCreateManyFichierConsultationInputEnvelope
    set?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    disconnect?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    delete?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    connect?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    update?: SuiviMedicalUpdateWithWhereUniqueWithoutFichierConsultationInput | SuiviMedicalUpdateWithWhereUniqueWithoutFichierConsultationInput[]
    updateMany?: SuiviMedicalUpdateManyWithWhereWithoutFichierConsultationInput | SuiviMedicalUpdateManyWithWhereWithoutFichierConsultationInput[]
    deleteMany?: SuiviMedicalScalarWhereInput | SuiviMedicalScalarWhereInput[]
  }

  export type SuiviMedicalUncheckedUpdateManyWithoutFichierConsultationNestedInput = {
    create?: XOR<SuiviMedicalCreateWithoutFichierConsultationInput, SuiviMedicalUncheckedCreateWithoutFichierConsultationInput> | SuiviMedicalCreateWithoutFichierConsultationInput[] | SuiviMedicalUncheckedCreateWithoutFichierConsultationInput[]
    connectOrCreate?: SuiviMedicalCreateOrConnectWithoutFichierConsultationInput | SuiviMedicalCreateOrConnectWithoutFichierConsultationInput[]
    upsert?: SuiviMedicalUpsertWithWhereUniqueWithoutFichierConsultationInput | SuiviMedicalUpsertWithWhereUniqueWithoutFichierConsultationInput[]
    createMany?: SuiviMedicalCreateManyFichierConsultationInputEnvelope
    set?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    disconnect?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    delete?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    connect?: SuiviMedicalWhereUniqueInput | SuiviMedicalWhereUniqueInput[]
    update?: SuiviMedicalUpdateWithWhereUniqueWithoutFichierConsultationInput | SuiviMedicalUpdateWithWhereUniqueWithoutFichierConsultationInput[]
    updateMany?: SuiviMedicalUpdateManyWithWhereWithoutFichierConsultationInput | SuiviMedicalUpdateManyWithWhereWithoutFichierConsultationInput[]
    deleteMany?: SuiviMedicalScalarWhereInput | SuiviMedicalScalarWhereInput[]
  }

  export type FichierConsultationCreateNestedOneWithoutSuivisMedicauxInput = {
    create?: XOR<FichierConsultationCreateWithoutSuivisMedicauxInput, FichierConsultationUncheckedCreateWithoutSuivisMedicauxInput>
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutSuivisMedicauxInput
    connect?: FichierConsultationWhereUniqueInput
  }

  export type EnumTypeSuiviEnumFieldUpdateOperationsInput = {
    set?: $Enums.TypeSuiviEnum
  }

  export type FichierConsultationUpdateOneRequiredWithoutSuivisMedicauxNestedInput = {
    create?: XOR<FichierConsultationCreateWithoutSuivisMedicauxInput, FichierConsultationUncheckedCreateWithoutSuivisMedicauxInput>
    connectOrCreate?: FichierConsultationCreateOrConnectWithoutSuivisMedicauxInput
    upsert?: FichierConsultationUpsertWithoutSuivisMedicauxInput
    connect?: FichierConsultationWhereUniqueInput
    update?: XOR<XOR<FichierConsultationUpdateToOneWithWhereWithoutSuivisMedicauxInput, FichierConsultationUpdateWithoutSuivisMedicauxInput>, FichierConsultationUncheckedUpdateWithoutSuivisMedicauxInput>
  }

  export type UtilisateurCreateNestedOneWithoutGardeInput = {
    create?: XOR<UtilisateurCreateWithoutGardeInput, UtilisateurUncheckedCreateWithoutGardeInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutGardeInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type EnumTypeGardeEnumFieldUpdateOperationsInput = {
    set?: $Enums.TypeGardeEnum
  }

  export type UtilisateurUpdateOneRequiredWithoutGardeNestedInput = {
    create?: XOR<UtilisateurCreateWithoutGardeInput, UtilisateurUncheckedCreateWithoutGardeInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutGardeInput
    upsert?: UtilisateurUpsertWithoutGardeInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutGardeInput, UtilisateurUpdateWithoutGardeInput>, UtilisateurUncheckedUpdateWithoutGardeInput>
  }

  export type PatientCreateNestedOneWithoutRendezVousInput = {
    create?: XOR<PatientCreateWithoutRendezVousInput, PatientUncheckedCreateWithoutRendezVousInput>
    connectOrCreate?: PatientCreateOrConnectWithoutRendezVousInput
    connect?: PatientWhereUniqueInput
  }

  export type UtilisateurCreateNestedOneWithoutRendezVousInput = {
    create?: XOR<UtilisateurCreateWithoutRendezVousInput, UtilisateurUncheckedCreateWithoutRendezVousInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutRendezVousInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type EnumStatutRendezVousFieldUpdateOperationsInput = {
    set?: $Enums.StatutRendezVous
  }

  export type PatientUpdateOneRequiredWithoutRendezVousNestedInput = {
    create?: XOR<PatientCreateWithoutRendezVousInput, PatientUncheckedCreateWithoutRendezVousInput>
    connectOrCreate?: PatientCreateOrConnectWithoutRendezVousInput
    upsert?: PatientUpsertWithoutRendezVousInput
    connect?: PatientWhereUniqueInput
    update?: XOR<XOR<PatientUpdateToOneWithWhereWithoutRendezVousInput, PatientUpdateWithoutRendezVousInput>, PatientUncheckedUpdateWithoutRendezVousInput>
  }

  export type UtilisateurUpdateOneRequiredWithoutRendezVousNestedInput = {
    create?: XOR<UtilisateurCreateWithoutRendezVousInput, UtilisateurUncheckedCreateWithoutRendezVousInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutRendezVousInput
    upsert?: UtilisateurUpsertWithoutRendezVousInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutRendezVousInput, UtilisateurUpdateWithoutRendezVousInput>, UtilisateurUncheckedUpdateWithoutRendezVousInput>
  }

  export type UtilisateurCreateNestedOneWithoutHistoriqueActionInput = {
    create?: XOR<UtilisateurCreateWithoutHistoriqueActionInput, UtilisateurUncheckedCreateWithoutHistoriqueActionInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutHistoriqueActionInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type EnumActionTypeFieldUpdateOperationsInput = {
    set?: $Enums.ActionType
  }

  export type UtilisateurUpdateOneRequiredWithoutHistoriqueActionNestedInput = {
    create?: XOR<UtilisateurCreateWithoutHistoriqueActionInput, UtilisateurUncheckedCreateWithoutHistoriqueActionInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutHistoriqueActionInput
    upsert?: UtilisateurUpsertWithoutHistoriqueActionInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutHistoriqueActionInput, UtilisateurUpdateWithoutHistoriqueActionInput>, UtilisateurUncheckedUpdateWithoutHistoriqueActionInput>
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

  export type NestedEnumRoleUtilisateurFilter<$PrismaModel = never> = {
    equals?: $Enums.RoleUtilisateur | EnumRoleUtilisateurFieldRefInput<$PrismaModel>
    in?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    notIn?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleUtilisateurFilter<$PrismaModel> | $Enums.RoleUtilisateur
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedEnumRoleUtilisateurWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RoleUtilisateur | EnumRoleUtilisateurFieldRefInput<$PrismaModel>
    in?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    notIn?: $Enums.RoleUtilisateur[] | ListEnumRoleUtilisateurFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleUtilisateurWithAggregatesFilter<$PrismaModel> | $Enums.RoleUtilisateur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleUtilisateurFilter<$PrismaModel>
    _max?: NestedEnumRoleUtilisateurFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedEnumTypeConsultationEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeConsultationEnum | EnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeConsultationEnumFilter<$PrismaModel> | $Enums.TypeConsultationEnum
  }

  export type NestedEnumTypeConsultationEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeConsultationEnum | EnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeConsultationEnum[] | ListEnumTypeConsultationEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeConsultationEnumWithAggregatesFilter<$PrismaModel> | $Enums.TypeConsultationEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeConsultationEnumFilter<$PrismaModel>
    _max?: NestedEnumTypeConsultationEnumFilter<$PrismaModel>
  }

  export type NestedEnumTypeSuiviEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeSuiviEnum | EnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeSuiviEnumFilter<$PrismaModel> | $Enums.TypeSuiviEnum
  }

  export type NestedEnumTypeSuiviEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeSuiviEnum | EnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeSuiviEnum[] | ListEnumTypeSuiviEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeSuiviEnumWithAggregatesFilter<$PrismaModel> | $Enums.TypeSuiviEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeSuiviEnumFilter<$PrismaModel>
    _max?: NestedEnumTypeSuiviEnumFilter<$PrismaModel>
  }

  export type NestedEnumTypeGardeEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeGardeEnum | EnumTypeGardeEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeGardeEnumFilter<$PrismaModel> | $Enums.TypeGardeEnum
  }

  export type NestedEnumTypeGardeEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeGardeEnum | EnumTypeGardeEnumFieldRefInput<$PrismaModel>
    in?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeGardeEnum[] | ListEnumTypeGardeEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeGardeEnumWithAggregatesFilter<$PrismaModel> | $Enums.TypeGardeEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeGardeEnumFilter<$PrismaModel>
    _max?: NestedEnumTypeGardeEnumFilter<$PrismaModel>
  }

  export type NestedEnumStatutRendezVousFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutRendezVous | EnumStatutRendezVousFieldRefInput<$PrismaModel>
    in?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutRendezVousFilter<$PrismaModel> | $Enums.StatutRendezVous
  }

  export type NestedEnumStatutRendezVousWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutRendezVous | EnumStatutRendezVousFieldRefInput<$PrismaModel>
    in?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutRendezVous[] | ListEnumStatutRendezVousFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutRendezVousWithAggregatesFilter<$PrismaModel> | $Enums.StatutRendezVous
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutRendezVousFilter<$PrismaModel>
    _max?: NestedEnumStatutRendezVousFilter<$PrismaModel>
  }

  export type NestedEnumActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ActionType | EnumActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumActionTypeFilter<$PrismaModel> | $Enums.ActionType
  }

  export type NestedEnumActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ActionType | EnumActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ActionType[] | ListEnumActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.ActionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumActionTypeFilter<$PrismaModel>
    _max?: NestedEnumActionTypeFilter<$PrismaModel>
  }

  export type DossierMedicalCreateWithoutUtilisateurCreateurInput = {
    dateCreation?: Date | string | null
    patient: PatientCreateNestedOneWithoutDossierMedicalInput
    fichiersConsultation?: FichierConsultationCreateNestedManyWithoutDossierMedicalInput
  }

  export type DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput = {
    id?: number
    patientId: number
    dateCreation?: Date | string | null
    fichiersConsultation?: FichierConsultationUncheckedCreateNestedManyWithoutDossierMedicalInput
  }

  export type DossierMedicalCreateOrConnectWithoutUtilisateurCreateurInput = {
    where: DossierMedicalWhereUniqueInput
    create: XOR<DossierMedicalCreateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput>
  }

  export type DossierMedicalCreateManyUtilisateurCreateurInputEnvelope = {
    data: DossierMedicalCreateManyUtilisateurCreateurInput | DossierMedicalCreateManyUtilisateurCreateurInput[]
    skipDuplicates?: boolean
  }

  export type FichierConsultationCreateWithoutUtilisateurCreateurInput = {
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    dossierMedical: DossierMedicalCreateNestedOneWithoutFichiersConsultationInput
    suivisMedicaux?: SuiviMedicalCreateNestedManyWithoutFichierConsultationInput
  }

  export type FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput = {
    id?: number
    dossierId: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    suivisMedicaux?: SuiviMedicalUncheckedCreateNestedManyWithoutFichierConsultationInput
  }

  export type FichierConsultationCreateOrConnectWithoutUtilisateurCreateurInput = {
    where: FichierConsultationWhereUniqueInput
    create: XOR<FichierConsultationCreateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput>
  }

  export type FichierConsultationCreateManyUtilisateurCreateurInputEnvelope = {
    data: FichierConsultationCreateManyUtilisateurCreateurInput | FichierConsultationCreateManyUtilisateurCreateurInput[]
    skipDuplicates?: boolean
  }

  export type GardeCreateWithoutMedecinInput = {
    dateDebut: Date | string
    dateFin: Date | string
    typeGarde: $Enums.TypeGardeEnum
  }

  export type GardeUncheckedCreateWithoutMedecinInput = {
    id?: number
    dateDebut: Date | string
    dateFin: Date | string
    typeGarde: $Enums.TypeGardeEnum
  }

  export type GardeCreateOrConnectWithoutMedecinInput = {
    where: GardeWhereUniqueInput
    create: XOR<GardeCreateWithoutMedecinInput, GardeUncheckedCreateWithoutMedecinInput>
  }

  export type GardeCreateManyMedecinInputEnvelope = {
    data: GardeCreateManyMedecinInput | GardeCreateManyMedecinInput[]
    skipDuplicates?: boolean
  }

  export type RendezVousCreateWithoutMedecinInput = {
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
    patient: PatientCreateNestedOneWithoutRendezVousInput
  }

  export type RendezVousUncheckedCreateWithoutMedecinInput = {
    id?: number
    patientId: number
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
  }

  export type RendezVousCreateOrConnectWithoutMedecinInput = {
    where: RendezVousWhereUniqueInput
    create: XOR<RendezVousCreateWithoutMedecinInput, RendezVousUncheckedCreateWithoutMedecinInput>
  }

  export type RendezVousCreateManyMedecinInputEnvelope = {
    data: RendezVousCreateManyMedecinInput | RendezVousCreateManyMedecinInput[]
    skipDuplicates?: boolean
  }

  export type HistoriqueActionCreateWithoutUtilisateurInput = {
    type: $Enums.ActionType
    action: string
    entityType?: string | null
    entityId?: number | null
    details?: string | null
    dateAction?: Date | string
  }

  export type HistoriqueActionUncheckedCreateWithoutUtilisateurInput = {
    id?: number
    type: $Enums.ActionType
    action: string
    entityType?: string | null
    entityId?: number | null
    details?: string | null
    dateAction?: Date | string
  }

  export type HistoriqueActionCreateOrConnectWithoutUtilisateurInput = {
    where: HistoriqueActionWhereUniqueInput
    create: XOR<HistoriqueActionCreateWithoutUtilisateurInput, HistoriqueActionUncheckedCreateWithoutUtilisateurInput>
  }

  export type HistoriqueActionCreateManyUtilisateurInputEnvelope = {
    data: HistoriqueActionCreateManyUtilisateurInput | HistoriqueActionCreateManyUtilisateurInput[]
    skipDuplicates?: boolean
  }

  export type DossierMedicalUpsertWithWhereUniqueWithoutUtilisateurCreateurInput = {
    where: DossierMedicalWhereUniqueInput
    update: XOR<DossierMedicalUpdateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedUpdateWithoutUtilisateurCreateurInput>
    create: XOR<DossierMedicalCreateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedCreateWithoutUtilisateurCreateurInput>
  }

  export type DossierMedicalUpdateWithWhereUniqueWithoutUtilisateurCreateurInput = {
    where: DossierMedicalWhereUniqueInput
    data: XOR<DossierMedicalUpdateWithoutUtilisateurCreateurInput, DossierMedicalUncheckedUpdateWithoutUtilisateurCreateurInput>
  }

  export type DossierMedicalUpdateManyWithWhereWithoutUtilisateurCreateurInput = {
    where: DossierMedicalScalarWhereInput
    data: XOR<DossierMedicalUpdateManyMutationInput, DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurInput>
  }

  export type DossierMedicalScalarWhereInput = {
    AND?: DossierMedicalScalarWhereInput | DossierMedicalScalarWhereInput[]
    OR?: DossierMedicalScalarWhereInput[]
    NOT?: DossierMedicalScalarWhereInput | DossierMedicalScalarWhereInput[]
    id?: IntFilter<"DossierMedical"> | number
    patientId?: IntFilter<"DossierMedical"> | number
    dateCreation?: DateTimeNullableFilter<"DossierMedical"> | Date | string | null
    creePar?: IntNullableFilter<"DossierMedical"> | number | null
  }

  export type FichierConsultationUpsertWithWhereUniqueWithoutUtilisateurCreateurInput = {
    where: FichierConsultationWhereUniqueInput
    update: XOR<FichierConsultationUpdateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedUpdateWithoutUtilisateurCreateurInput>
    create: XOR<FichierConsultationCreateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedCreateWithoutUtilisateurCreateurInput>
  }

  export type FichierConsultationUpdateWithWhereUniqueWithoutUtilisateurCreateurInput = {
    where: FichierConsultationWhereUniqueInput
    data: XOR<FichierConsultationUpdateWithoutUtilisateurCreateurInput, FichierConsultationUncheckedUpdateWithoutUtilisateurCreateurInput>
  }

  export type FichierConsultationUpdateManyWithWhereWithoutUtilisateurCreateurInput = {
    where: FichierConsultationScalarWhereInput
    data: XOR<FichierConsultationUpdateManyMutationInput, FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurInput>
  }

  export type FichierConsultationScalarWhereInput = {
    AND?: FichierConsultationScalarWhereInput | FichierConsultationScalarWhereInput[]
    OR?: FichierConsultationScalarWhereInput[]
    NOT?: FichierConsultationScalarWhereInput | FichierConsultationScalarWhereInput[]
    id?: IntFilter<"FichierConsultation"> | number
    dossierId?: IntFilter<"FichierConsultation"> | number
    motifConsultation?: StringFilter<"FichierConsultation"> | string
    diagnostic?: StringNullableFilter<"FichierConsultation"> | string | null
    prescriptions?: StringNullableFilter<"FichierConsultation"> | string | null
    observations?: StringNullableFilter<"FichierConsultation"> | string | null
    typeConsultation?: EnumTypeConsultationEnumFilter<"FichierConsultation"> | $Enums.TypeConsultationEnum
    dateConsultation?: DateTimeNullableFilter<"FichierConsultation"> | Date | string | null
    creePar?: IntNullableFilter<"FichierConsultation"> | number | null
  }

  export type GardeUpsertWithWhereUniqueWithoutMedecinInput = {
    where: GardeWhereUniqueInput
    update: XOR<GardeUpdateWithoutMedecinInput, GardeUncheckedUpdateWithoutMedecinInput>
    create: XOR<GardeCreateWithoutMedecinInput, GardeUncheckedCreateWithoutMedecinInput>
  }

  export type GardeUpdateWithWhereUniqueWithoutMedecinInput = {
    where: GardeWhereUniqueInput
    data: XOR<GardeUpdateWithoutMedecinInput, GardeUncheckedUpdateWithoutMedecinInput>
  }

  export type GardeUpdateManyWithWhereWithoutMedecinInput = {
    where: GardeScalarWhereInput
    data: XOR<GardeUpdateManyMutationInput, GardeUncheckedUpdateManyWithoutMedecinInput>
  }

  export type GardeScalarWhereInput = {
    AND?: GardeScalarWhereInput | GardeScalarWhereInput[]
    OR?: GardeScalarWhereInput[]
    NOT?: GardeScalarWhereInput | GardeScalarWhereInput[]
    id?: IntFilter<"Garde"> | number
    medecinId?: IntFilter<"Garde"> | number
    dateDebut?: DateTimeFilter<"Garde"> | Date | string
    dateFin?: DateTimeFilter<"Garde"> | Date | string
    typeGarde?: EnumTypeGardeEnumFilter<"Garde"> | $Enums.TypeGardeEnum
  }

  export type RendezVousUpsertWithWhereUniqueWithoutMedecinInput = {
    where: RendezVousWhereUniqueInput
    update: XOR<RendezVousUpdateWithoutMedecinInput, RendezVousUncheckedUpdateWithoutMedecinInput>
    create: XOR<RendezVousCreateWithoutMedecinInput, RendezVousUncheckedCreateWithoutMedecinInput>
  }

  export type RendezVousUpdateWithWhereUniqueWithoutMedecinInput = {
    where: RendezVousWhereUniqueInput
    data: XOR<RendezVousUpdateWithoutMedecinInput, RendezVousUncheckedUpdateWithoutMedecinInput>
  }

  export type RendezVousUpdateManyWithWhereWithoutMedecinInput = {
    where: RendezVousScalarWhereInput
    data: XOR<RendezVousUpdateManyMutationInput, RendezVousUncheckedUpdateManyWithoutMedecinInput>
  }

  export type RendezVousScalarWhereInput = {
    AND?: RendezVousScalarWhereInput | RendezVousScalarWhereInput[]
    OR?: RendezVousScalarWhereInput[]
    NOT?: RendezVousScalarWhereInput | RendezVousScalarWhereInput[]
    id?: IntFilter<"RendezVous"> | number
    patientId?: IntFilter<"RendezVous"> | number
    medecinId?: IntFilter<"RendezVous"> | number
    dateHeure?: DateTimeFilter<"RendezVous"> | Date | string
    motif?: StringFilter<"RendezVous"> | string
    statut?: EnumStatutRendezVousFilter<"RendezVous"> | $Enums.StatutRendezVous
    notes?: StringNullableFilter<"RendezVous"> | string | null
    duree?: IntNullableFilter<"RendezVous"> | number | null
  }

  export type HistoriqueActionUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: HistoriqueActionWhereUniqueInput
    update: XOR<HistoriqueActionUpdateWithoutUtilisateurInput, HistoriqueActionUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<HistoriqueActionCreateWithoutUtilisateurInput, HistoriqueActionUncheckedCreateWithoutUtilisateurInput>
  }

  export type HistoriqueActionUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: HistoriqueActionWhereUniqueInput
    data: XOR<HistoriqueActionUpdateWithoutUtilisateurInput, HistoriqueActionUncheckedUpdateWithoutUtilisateurInput>
  }

  export type HistoriqueActionUpdateManyWithWhereWithoutUtilisateurInput = {
    where: HistoriqueActionScalarWhereInput
    data: XOR<HistoriqueActionUpdateManyMutationInput, HistoriqueActionUncheckedUpdateManyWithoutUtilisateurInput>
  }

  export type HistoriqueActionScalarWhereInput = {
    AND?: HistoriqueActionScalarWhereInput | HistoriqueActionScalarWhereInput[]
    OR?: HistoriqueActionScalarWhereInput[]
    NOT?: HistoriqueActionScalarWhereInput | HistoriqueActionScalarWhereInput[]
    id?: IntFilter<"HistoriqueAction"> | number
    utilisateurId?: IntFilter<"HistoriqueAction"> | number
    type?: EnumActionTypeFilter<"HistoriqueAction"> | $Enums.ActionType
    action?: StringFilter<"HistoriqueAction"> | string
    entityType?: StringNullableFilter<"HistoriqueAction"> | string | null
    entityId?: IntNullableFilter<"HistoriqueAction"> | number | null
    details?: StringNullableFilter<"HistoriqueAction"> | string | null
    dateAction?: DateTimeFilter<"HistoriqueAction"> | Date | string
  }

  export type DossierMedicalCreateWithoutPatientInput = {
    dateCreation?: Date | string | null
    utilisateurCreateur?: UtilisateurCreateNestedOneWithoutDossiersCreeesInput
    fichiersConsultation?: FichierConsultationCreateNestedManyWithoutDossierMedicalInput
  }

  export type DossierMedicalUncheckedCreateWithoutPatientInput = {
    id?: number
    dateCreation?: Date | string | null
    creePar?: number | null
    fichiersConsultation?: FichierConsultationUncheckedCreateNestedManyWithoutDossierMedicalInput
  }

  export type DossierMedicalCreateOrConnectWithoutPatientInput = {
    where: DossierMedicalWhereUniqueInput
    create: XOR<DossierMedicalCreateWithoutPatientInput, DossierMedicalUncheckedCreateWithoutPatientInput>
  }

  export type RendezVousCreateWithoutPatientInput = {
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
    medecin: UtilisateurCreateNestedOneWithoutRendezVousInput
  }

  export type RendezVousUncheckedCreateWithoutPatientInput = {
    id?: number
    medecinId: number
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
  }

  export type RendezVousCreateOrConnectWithoutPatientInput = {
    where: RendezVousWhereUniqueInput
    create: XOR<RendezVousCreateWithoutPatientInput, RendezVousUncheckedCreateWithoutPatientInput>
  }

  export type RendezVousCreateManyPatientInputEnvelope = {
    data: RendezVousCreateManyPatientInput | RendezVousCreateManyPatientInput[]
    skipDuplicates?: boolean
  }

  export type DossierMedicalUpsertWithoutPatientInput = {
    update: XOR<DossierMedicalUpdateWithoutPatientInput, DossierMedicalUncheckedUpdateWithoutPatientInput>
    create: XOR<DossierMedicalCreateWithoutPatientInput, DossierMedicalUncheckedCreateWithoutPatientInput>
    where?: DossierMedicalWhereInput
  }

  export type DossierMedicalUpdateToOneWithWhereWithoutPatientInput = {
    where?: DossierMedicalWhereInput
    data: XOR<DossierMedicalUpdateWithoutPatientInput, DossierMedicalUncheckedUpdateWithoutPatientInput>
  }

  export type DossierMedicalUpdateWithoutPatientInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurCreateur?: UtilisateurUpdateOneWithoutDossiersCreeesNestedInput
    fichiersConsultation?: FichierConsultationUpdateManyWithoutDossierMedicalNestedInput
  }

  export type DossierMedicalUncheckedUpdateWithoutPatientInput = {
    id?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
    fichiersConsultation?: FichierConsultationUncheckedUpdateManyWithoutDossierMedicalNestedInput
  }

  export type RendezVousUpsertWithWhereUniqueWithoutPatientInput = {
    where: RendezVousWhereUniqueInput
    update: XOR<RendezVousUpdateWithoutPatientInput, RendezVousUncheckedUpdateWithoutPatientInput>
    create: XOR<RendezVousCreateWithoutPatientInput, RendezVousUncheckedCreateWithoutPatientInput>
  }

  export type RendezVousUpdateWithWhereUniqueWithoutPatientInput = {
    where: RendezVousWhereUniqueInput
    data: XOR<RendezVousUpdateWithoutPatientInput, RendezVousUncheckedUpdateWithoutPatientInput>
  }

  export type RendezVousUpdateManyWithWhereWithoutPatientInput = {
    where: RendezVousScalarWhereInput
    data: XOR<RendezVousUpdateManyMutationInput, RendezVousUncheckedUpdateManyWithoutPatientInput>
  }

  export type UtilisateurCreateWithoutDossiersCreeesInput = {
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    consultationsCreees?: FichierConsultationCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutDossiersCreeesInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    consultationsCreees?: FichierConsultationUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeUncheckedCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutDossiersCreeesInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutDossiersCreeesInput, UtilisateurUncheckedCreateWithoutDossiersCreeesInput>
  }

  export type PatientCreateWithoutDossierMedicalInput = {
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
    RendezVous?: RendezVousCreateNestedManyWithoutPatientInput
  }

  export type PatientUncheckedCreateWithoutDossierMedicalInput = {
    id?: number
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutPatientInput
  }

  export type PatientCreateOrConnectWithoutDossierMedicalInput = {
    where: PatientWhereUniqueInput
    create: XOR<PatientCreateWithoutDossierMedicalInput, PatientUncheckedCreateWithoutDossierMedicalInput>
  }

  export type FichierConsultationCreateWithoutDossierMedicalInput = {
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    utilisateurCreateur?: UtilisateurCreateNestedOneWithoutConsultationsCreeesInput
    suivisMedicaux?: SuiviMedicalCreateNestedManyWithoutFichierConsultationInput
  }

  export type FichierConsultationUncheckedCreateWithoutDossierMedicalInput = {
    id?: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    creePar?: number | null
    suivisMedicaux?: SuiviMedicalUncheckedCreateNestedManyWithoutFichierConsultationInput
  }

  export type FichierConsultationCreateOrConnectWithoutDossierMedicalInput = {
    where: FichierConsultationWhereUniqueInput
    create: XOR<FichierConsultationCreateWithoutDossierMedicalInput, FichierConsultationUncheckedCreateWithoutDossierMedicalInput>
  }

  export type FichierConsultationCreateManyDossierMedicalInputEnvelope = {
    data: FichierConsultationCreateManyDossierMedicalInput | FichierConsultationCreateManyDossierMedicalInput[]
    skipDuplicates?: boolean
  }

  export type UtilisateurUpsertWithoutDossiersCreeesInput = {
    update: XOR<UtilisateurUpdateWithoutDossiersCreeesInput, UtilisateurUncheckedUpdateWithoutDossiersCreeesInput>
    create: XOR<UtilisateurCreateWithoutDossiersCreeesInput, UtilisateurUncheckedCreateWithoutDossiersCreeesInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutDossiersCreeesInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutDossiersCreeesInput, UtilisateurUncheckedUpdateWithoutDossiersCreeesInput>
  }

  export type UtilisateurUpdateWithoutDossiersCreeesInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consultationsCreees?: FichierConsultationUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutDossiersCreeesInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consultationsCreees?: FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUncheckedUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUncheckedUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type PatientUpsertWithoutDossierMedicalInput = {
    update: XOR<PatientUpdateWithoutDossierMedicalInput, PatientUncheckedUpdateWithoutDossierMedicalInput>
    create: XOR<PatientCreateWithoutDossierMedicalInput, PatientUncheckedCreateWithoutDossierMedicalInput>
    where?: PatientWhereInput
  }

  export type PatientUpdateToOneWithWhereWithoutDossierMedicalInput = {
    where?: PatientWhereInput
    data: XOR<PatientUpdateWithoutDossierMedicalInput, PatientUncheckedUpdateWithoutDossierMedicalInput>
  }

  export type PatientUpdateWithoutDossierMedicalInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    RendezVous?: RendezVousUpdateManyWithoutPatientNestedInput
  }

  export type PatientUncheckedUpdateWithoutDossierMedicalInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    RendezVous?: RendezVousUncheckedUpdateManyWithoutPatientNestedInput
  }

  export type FichierConsultationUpsertWithWhereUniqueWithoutDossierMedicalInput = {
    where: FichierConsultationWhereUniqueInput
    update: XOR<FichierConsultationUpdateWithoutDossierMedicalInput, FichierConsultationUncheckedUpdateWithoutDossierMedicalInput>
    create: XOR<FichierConsultationCreateWithoutDossierMedicalInput, FichierConsultationUncheckedCreateWithoutDossierMedicalInput>
  }

  export type FichierConsultationUpdateWithWhereUniqueWithoutDossierMedicalInput = {
    where: FichierConsultationWhereUniqueInput
    data: XOR<FichierConsultationUpdateWithoutDossierMedicalInput, FichierConsultationUncheckedUpdateWithoutDossierMedicalInput>
  }

  export type FichierConsultationUpdateManyWithWhereWithoutDossierMedicalInput = {
    where: FichierConsultationScalarWhereInput
    data: XOR<FichierConsultationUpdateManyMutationInput, FichierConsultationUncheckedUpdateManyWithoutDossierMedicalInput>
  }

  export type UtilisateurCreateWithoutConsultationsCreeesInput = {
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutConsultationsCreeesInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeUncheckedCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutConsultationsCreeesInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutConsultationsCreeesInput, UtilisateurUncheckedCreateWithoutConsultationsCreeesInput>
  }

  export type DossierMedicalCreateWithoutFichiersConsultationInput = {
    dateCreation?: Date | string | null
    utilisateurCreateur?: UtilisateurCreateNestedOneWithoutDossiersCreeesInput
    patient: PatientCreateNestedOneWithoutDossierMedicalInput
  }

  export type DossierMedicalUncheckedCreateWithoutFichiersConsultationInput = {
    id?: number
    patientId: number
    dateCreation?: Date | string | null
    creePar?: number | null
  }

  export type DossierMedicalCreateOrConnectWithoutFichiersConsultationInput = {
    where: DossierMedicalWhereUniqueInput
    create: XOR<DossierMedicalCreateWithoutFichiersConsultationInput, DossierMedicalUncheckedCreateWithoutFichiersConsultationInput>
  }

  export type SuiviMedicalCreateWithoutFichierConsultationInput = {
    typeSuivi: $Enums.TypeSuiviEnum
    details?: string | null
    dateSuivi: Date | string
  }

  export type SuiviMedicalUncheckedCreateWithoutFichierConsultationInput = {
    id?: number
    typeSuivi: $Enums.TypeSuiviEnum
    details?: string | null
    dateSuivi: Date | string
  }

  export type SuiviMedicalCreateOrConnectWithoutFichierConsultationInput = {
    where: SuiviMedicalWhereUniqueInput
    create: XOR<SuiviMedicalCreateWithoutFichierConsultationInput, SuiviMedicalUncheckedCreateWithoutFichierConsultationInput>
  }

  export type SuiviMedicalCreateManyFichierConsultationInputEnvelope = {
    data: SuiviMedicalCreateManyFichierConsultationInput | SuiviMedicalCreateManyFichierConsultationInput[]
    skipDuplicates?: boolean
  }

  export type UtilisateurUpsertWithoutConsultationsCreeesInput = {
    update: XOR<UtilisateurUpdateWithoutConsultationsCreeesInput, UtilisateurUncheckedUpdateWithoutConsultationsCreeesInput>
    create: XOR<UtilisateurCreateWithoutConsultationsCreeesInput, UtilisateurUncheckedCreateWithoutConsultationsCreeesInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutConsultationsCreeesInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutConsultationsCreeesInput, UtilisateurUncheckedUpdateWithoutConsultationsCreeesInput>
  }

  export type UtilisateurUpdateWithoutConsultationsCreeesInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutConsultationsCreeesInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUncheckedUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUncheckedUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type DossierMedicalUpsertWithoutFichiersConsultationInput = {
    update: XOR<DossierMedicalUpdateWithoutFichiersConsultationInput, DossierMedicalUncheckedUpdateWithoutFichiersConsultationInput>
    create: XOR<DossierMedicalCreateWithoutFichiersConsultationInput, DossierMedicalUncheckedCreateWithoutFichiersConsultationInput>
    where?: DossierMedicalWhereInput
  }

  export type DossierMedicalUpdateToOneWithWhereWithoutFichiersConsultationInput = {
    where?: DossierMedicalWhereInput
    data: XOR<DossierMedicalUpdateWithoutFichiersConsultationInput, DossierMedicalUncheckedUpdateWithoutFichiersConsultationInput>
  }

  export type DossierMedicalUpdateWithoutFichiersConsultationInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurCreateur?: UtilisateurUpdateOneWithoutDossiersCreeesNestedInput
    patient?: PatientUpdateOneRequiredWithoutDossierMedicalNestedInput
  }

  export type DossierMedicalUncheckedUpdateWithoutFichiersConsultationInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SuiviMedicalUpsertWithWhereUniqueWithoutFichierConsultationInput = {
    where: SuiviMedicalWhereUniqueInput
    update: XOR<SuiviMedicalUpdateWithoutFichierConsultationInput, SuiviMedicalUncheckedUpdateWithoutFichierConsultationInput>
    create: XOR<SuiviMedicalCreateWithoutFichierConsultationInput, SuiviMedicalUncheckedCreateWithoutFichierConsultationInput>
  }

  export type SuiviMedicalUpdateWithWhereUniqueWithoutFichierConsultationInput = {
    where: SuiviMedicalWhereUniqueInput
    data: XOR<SuiviMedicalUpdateWithoutFichierConsultationInput, SuiviMedicalUncheckedUpdateWithoutFichierConsultationInput>
  }

  export type SuiviMedicalUpdateManyWithWhereWithoutFichierConsultationInput = {
    where: SuiviMedicalScalarWhereInput
    data: XOR<SuiviMedicalUpdateManyMutationInput, SuiviMedicalUncheckedUpdateManyWithoutFichierConsultationInput>
  }

  export type SuiviMedicalScalarWhereInput = {
    AND?: SuiviMedicalScalarWhereInput | SuiviMedicalScalarWhereInput[]
    OR?: SuiviMedicalScalarWhereInput[]
    NOT?: SuiviMedicalScalarWhereInput | SuiviMedicalScalarWhereInput[]
    id?: IntFilter<"SuiviMedical"> | number
    fichierConsultationId?: IntFilter<"SuiviMedical"> | number
    typeSuivi?: EnumTypeSuiviEnumFilter<"SuiviMedical"> | $Enums.TypeSuiviEnum
    details?: StringNullableFilter<"SuiviMedical"> | string | null
    dateSuivi?: DateTimeFilter<"SuiviMedical"> | Date | string
  }

  export type FichierConsultationCreateWithoutSuivisMedicauxInput = {
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    utilisateurCreateur?: UtilisateurCreateNestedOneWithoutConsultationsCreeesInput
    dossierMedical: DossierMedicalCreateNestedOneWithoutFichiersConsultationInput
  }

  export type FichierConsultationUncheckedCreateWithoutSuivisMedicauxInput = {
    id?: number
    dossierId: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    creePar?: number | null
  }

  export type FichierConsultationCreateOrConnectWithoutSuivisMedicauxInput = {
    where: FichierConsultationWhereUniqueInput
    create: XOR<FichierConsultationCreateWithoutSuivisMedicauxInput, FichierConsultationUncheckedCreateWithoutSuivisMedicauxInput>
  }

  export type FichierConsultationUpsertWithoutSuivisMedicauxInput = {
    update: XOR<FichierConsultationUpdateWithoutSuivisMedicauxInput, FichierConsultationUncheckedUpdateWithoutSuivisMedicauxInput>
    create: XOR<FichierConsultationCreateWithoutSuivisMedicauxInput, FichierConsultationUncheckedCreateWithoutSuivisMedicauxInput>
    where?: FichierConsultationWhereInput
  }

  export type FichierConsultationUpdateToOneWithWhereWithoutSuivisMedicauxInput = {
    where?: FichierConsultationWhereInput
    data: XOR<FichierConsultationUpdateWithoutSuivisMedicauxInput, FichierConsultationUncheckedUpdateWithoutSuivisMedicauxInput>
  }

  export type FichierConsultationUpdateWithoutSuivisMedicauxInput = {
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurCreateur?: UtilisateurUpdateOneWithoutConsultationsCreeesNestedInput
    dossierMedical?: DossierMedicalUpdateOneRequiredWithoutFichiersConsultationNestedInput
  }

  export type FichierConsultationUncheckedUpdateWithoutSuivisMedicauxInput = {
    id?: IntFieldUpdateOperationsInput | number
    dossierId?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type UtilisateurCreateWithoutGardeInput = {
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationCreateNestedManyWithoutUtilisateurCreateurInput
    RendezVous?: RendezVousCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutGardeInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutGardeInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutGardeInput, UtilisateurUncheckedCreateWithoutGardeInput>
  }

  export type UtilisateurUpsertWithoutGardeInput = {
    update: XOR<UtilisateurUpdateWithoutGardeInput, UtilisateurUncheckedUpdateWithoutGardeInput>
    create: XOR<UtilisateurCreateWithoutGardeInput, UtilisateurUncheckedCreateWithoutGardeInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutGardeInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutGardeInput, UtilisateurUncheckedUpdateWithoutGardeInput>
  }

  export type UtilisateurUpdateWithoutGardeInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUpdateManyWithoutUtilisateurCreateurNestedInput
    RendezVous?: RendezVousUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutGardeInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    RendezVous?: RendezVousUncheckedUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type PatientCreateWithoutRendezVousInput = {
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
    dossierMedical?: DossierMedicalCreateNestedOneWithoutPatientInput
  }

  export type PatientUncheckedCreateWithoutRendezVousInput = {
    id?: number
    nom: string
    prenom: string
    dateNaissance: Date | string
    sexe?: string | null
    adresse?: string | null
    dateCreation?: Date | string | null
    dossierMedical?: DossierMedicalUncheckedCreateNestedOneWithoutPatientInput
  }

  export type PatientCreateOrConnectWithoutRendezVousInput = {
    where: PatientWhereUniqueInput
    create: XOR<PatientCreateWithoutRendezVousInput, PatientUncheckedCreateWithoutRendezVousInput>
  }

  export type UtilisateurCreateWithoutRendezVousInput = {
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutRendezVousInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeUncheckedCreateNestedManyWithoutMedecinInput
    historiqueAction?: HistoriqueActionUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutRendezVousInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutRendezVousInput, UtilisateurUncheckedCreateWithoutRendezVousInput>
  }

  export type PatientUpsertWithoutRendezVousInput = {
    update: XOR<PatientUpdateWithoutRendezVousInput, PatientUncheckedUpdateWithoutRendezVousInput>
    create: XOR<PatientCreateWithoutRendezVousInput, PatientUncheckedCreateWithoutRendezVousInput>
    where?: PatientWhereInput
  }

  export type PatientUpdateToOneWithWhereWithoutRendezVousInput = {
    where?: PatientWhereInput
    data: XOR<PatientUpdateWithoutRendezVousInput, PatientUncheckedUpdateWithoutRendezVousInput>
  }

  export type PatientUpdateWithoutRendezVousInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dossierMedical?: DossierMedicalUpdateOneWithoutPatientNestedInput
  }

  export type PatientUncheckedUpdateWithoutRendezVousInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    dateNaissance?: DateTimeFieldUpdateOperationsInput | Date | string
    sexe?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dossierMedical?: DossierMedicalUncheckedUpdateOneWithoutPatientNestedInput
  }

  export type UtilisateurUpsertWithoutRendezVousInput = {
    update: XOR<UtilisateurUpdateWithoutRendezVousInput, UtilisateurUncheckedUpdateWithoutRendezVousInput>
    create: XOR<UtilisateurCreateWithoutRendezVousInput, UtilisateurUncheckedCreateWithoutRendezVousInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutRendezVousInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutRendezVousInput, UtilisateurUncheckedUpdateWithoutRendezVousInput>
  }

  export type UtilisateurUpdateWithoutRendezVousInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutRendezVousInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUncheckedUpdateManyWithoutMedecinNestedInput
    historiqueAction?: HistoriqueActionUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurCreateWithoutHistoriqueActionInput = {
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousCreateNestedManyWithoutMedecinInput
  }

  export type UtilisateurUncheckedCreateWithoutHistoriqueActionInput = {
    id?: number
    nom: string
    prenom: string
    email: string
    mot_de_passe: string
    role: $Enums.RoleUtilisateur
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    dossiersCreees?: DossierMedicalUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    consultationsCreees?: FichierConsultationUncheckedCreateNestedManyWithoutUtilisateurCreateurInput
    Garde?: GardeUncheckedCreateNestedManyWithoutMedecinInput
    RendezVous?: RendezVousUncheckedCreateNestedManyWithoutMedecinInput
  }

  export type UtilisateurCreateOrConnectWithoutHistoriqueActionInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutHistoriqueActionInput, UtilisateurUncheckedCreateWithoutHistoriqueActionInput>
  }

  export type UtilisateurUpsertWithoutHistoriqueActionInput = {
    update: XOR<UtilisateurUpdateWithoutHistoriqueActionInput, UtilisateurUncheckedUpdateWithoutHistoriqueActionInput>
    create: XOR<UtilisateurCreateWithoutHistoriqueActionInput, UtilisateurUncheckedCreateWithoutHistoriqueActionInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutHistoriqueActionInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutHistoriqueActionInput, UtilisateurUncheckedUpdateWithoutHistoriqueActionInput>
  }

  export type UtilisateurUpdateWithoutHistoriqueActionInput = {
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUpdateManyWithoutMedecinNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutHistoriqueActionInput = {
    id?: IntFieldUpdateOperationsInput | number
    nom?: StringFieldUpdateOperationsInput | string
    prenom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    mot_de_passe?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleUtilisateurFieldUpdateOperationsInput | $Enums.RoleUtilisateur
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dossiersCreees?: DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    consultationsCreees?: FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurNestedInput
    Garde?: GardeUncheckedUpdateManyWithoutMedecinNestedInput
    RendezVous?: RendezVousUncheckedUpdateManyWithoutMedecinNestedInput
  }

  export type DossierMedicalCreateManyUtilisateurCreateurInput = {
    id?: number
    patientId: number
    dateCreation?: Date | string | null
  }

  export type FichierConsultationCreateManyUtilisateurCreateurInput = {
    id?: number
    dossierId: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
  }

  export type GardeCreateManyMedecinInput = {
    id?: number
    dateDebut: Date | string
    dateFin: Date | string
    typeGarde: $Enums.TypeGardeEnum
  }

  export type RendezVousCreateManyMedecinInput = {
    id?: number
    patientId: number
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
  }

  export type HistoriqueActionCreateManyUtilisateurInput = {
    id?: number
    type: $Enums.ActionType
    action: string
    entityType?: string | null
    entityId?: number | null
    details?: string | null
    dateAction?: Date | string
  }

  export type DossierMedicalUpdateWithoutUtilisateurCreateurInput = {
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    patient?: PatientUpdateOneRequiredWithoutDossierMedicalNestedInput
    fichiersConsultation?: FichierConsultationUpdateManyWithoutDossierMedicalNestedInput
  }

  export type DossierMedicalUncheckedUpdateWithoutUtilisateurCreateurInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fichiersConsultation?: FichierConsultationUncheckedUpdateManyWithoutDossierMedicalNestedInput
  }

  export type DossierMedicalUncheckedUpdateManyWithoutUtilisateurCreateurInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateCreation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type FichierConsultationUpdateWithoutUtilisateurCreateurInput = {
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dossierMedical?: DossierMedicalUpdateOneRequiredWithoutFichiersConsultationNestedInput
    suivisMedicaux?: SuiviMedicalUpdateManyWithoutFichierConsultationNestedInput
  }

  export type FichierConsultationUncheckedUpdateWithoutUtilisateurCreateurInput = {
    id?: IntFieldUpdateOperationsInput | number
    dossierId?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suivisMedicaux?: SuiviMedicalUncheckedUpdateManyWithoutFichierConsultationNestedInput
  }

  export type FichierConsultationUncheckedUpdateManyWithoutUtilisateurCreateurInput = {
    id?: IntFieldUpdateOperationsInput | number
    dossierId?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type GardeUpdateWithoutMedecinInput = {
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
  }

  export type GardeUncheckedUpdateWithoutMedecinInput = {
    id?: IntFieldUpdateOperationsInput | number
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
  }

  export type GardeUncheckedUpdateManyWithoutMedecinInput = {
    id?: IntFieldUpdateOperationsInput | number
    dateDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    dateFin?: DateTimeFieldUpdateOperationsInput | Date | string
    typeGarde?: EnumTypeGardeEnumFieldUpdateOperationsInput | $Enums.TypeGardeEnum
  }

  export type RendezVousUpdateWithoutMedecinInput = {
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
    patient?: PatientUpdateOneRequiredWithoutRendezVousNestedInput
  }

  export type RendezVousUncheckedUpdateWithoutMedecinInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RendezVousUncheckedUpdateManyWithoutMedecinInput = {
    id?: IntFieldUpdateOperationsInput | number
    patientId?: IntFieldUpdateOperationsInput | number
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type HistoriqueActionUpdateWithoutUtilisateurInput = {
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HistoriqueActionUncheckedUpdateWithoutUtilisateurInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HistoriqueActionUncheckedUpdateManyWithoutUtilisateurInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: EnumActionTypeFieldUpdateOperationsInput | $Enums.ActionType
    action?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateAction?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RendezVousCreateManyPatientInput = {
    id?: number
    medecinId: number
    dateHeure: Date | string
    motif: string
    statut: $Enums.StatutRendezVous
    notes?: string | null
    duree?: number | null
  }

  export type RendezVousUpdateWithoutPatientInput = {
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
    medecin?: UtilisateurUpdateOneRequiredWithoutRendezVousNestedInput
  }

  export type RendezVousUncheckedUpdateWithoutPatientInput = {
    id?: IntFieldUpdateOperationsInput | number
    medecinId?: IntFieldUpdateOperationsInput | number
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type RendezVousUncheckedUpdateManyWithoutPatientInput = {
    id?: IntFieldUpdateOperationsInput | number
    medecinId?: IntFieldUpdateOperationsInput | number
    dateHeure?: DateTimeFieldUpdateOperationsInput | Date | string
    motif?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutRendezVousFieldUpdateOperationsInput | $Enums.StatutRendezVous
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    duree?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type FichierConsultationCreateManyDossierMedicalInput = {
    id?: number
    motifConsultation: string
    diagnostic?: string | null
    prescriptions?: string | null
    observations?: string | null
    typeConsultation: $Enums.TypeConsultationEnum
    dateConsultation?: Date | string | null
    creePar?: number | null
  }

  export type FichierConsultationUpdateWithoutDossierMedicalInput = {
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurCreateur?: UtilisateurUpdateOneWithoutConsultationsCreeesNestedInput
    suivisMedicaux?: SuiviMedicalUpdateManyWithoutFichierConsultationNestedInput
  }

  export type FichierConsultationUncheckedUpdateWithoutDossierMedicalInput = {
    id?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
    suivisMedicaux?: SuiviMedicalUncheckedUpdateManyWithoutFichierConsultationNestedInput
  }

  export type FichierConsultationUncheckedUpdateManyWithoutDossierMedicalInput = {
    id?: IntFieldUpdateOperationsInput | number
    motifConsultation?: StringFieldUpdateOperationsInput | string
    diagnostic?: NullableStringFieldUpdateOperationsInput | string | null
    prescriptions?: NullableStringFieldUpdateOperationsInput | string | null
    observations?: NullableStringFieldUpdateOperationsInput | string | null
    typeConsultation?: EnumTypeConsultationEnumFieldUpdateOperationsInput | $Enums.TypeConsultationEnum
    dateConsultation?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    creePar?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SuiviMedicalCreateManyFichierConsultationInput = {
    id?: number
    typeSuivi: $Enums.TypeSuiviEnum
    details?: string | null
    dateSuivi: Date | string
  }

  export type SuiviMedicalUpdateWithoutFichierConsultationInput = {
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SuiviMedicalUncheckedUpdateWithoutFichierConsultationInput = {
    id?: IntFieldUpdateOperationsInput | number
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SuiviMedicalUncheckedUpdateManyWithoutFichierConsultationInput = {
    id?: IntFieldUpdateOperationsInput | number
    typeSuivi?: EnumTypeSuiviEnumFieldUpdateOperationsInput | $Enums.TypeSuiviEnum
    details?: NullableStringFieldUpdateOperationsInput | string | null
    dateSuivi?: DateTimeFieldUpdateOperationsInput | Date | string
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