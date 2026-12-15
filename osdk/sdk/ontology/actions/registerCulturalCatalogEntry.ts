import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCulturalCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nameEn: {
      displayName: 'NameEn';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nameTh: {
      displayName: 'NameTh';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    summary: {
      displayName: 'Summary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a new cultural catalog entry for Thailand, requiring a verified source URL and retrieved-at timestamp.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly nameEn?: ActionParam.PrimitiveType<'string'> | null;

    readonly nameTh: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly summary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new cultural catalog entry for Thailand, requiring a verified source URL and retrieved-at timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCulturalCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCulturalCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new cultural catalog entry for Thailand, requiring a verified source URL and retrieved-at timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} [nameEn]
 * @param {ActionParam.PrimitiveType<"string">} nameTh
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} [summary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCulturalCatalogEntry extends ActionDefinition<registerCulturalCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCulturalCatalogEntry';
    description: 'Adds a new cultural catalog entry for Thailand, requiring a verified source URL and retrieved-at timestamp.';
    displayName: 'Register Cultural Catalog Entry';
    modifiedEntities: {
      CulturalCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCulturalCatalogEntry.ParamsDefinition;
    rid: 'ri.action.register-cultural-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cultural-catalog-entry';

    signatures: registerCulturalCatalogEntry.Signatures;
  };
  apiName: 'registerCulturalCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'register-cultural-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCulturalCatalogEntry: registerCulturalCatalogEntry = {
  apiName: 'registerCulturalCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'register-cultural-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
