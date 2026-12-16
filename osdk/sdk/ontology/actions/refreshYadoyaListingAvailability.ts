import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshYadoyaListingAvailability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    availabilityRefreshedAt: {
      displayName: 'AvailabilityRefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    baseRate: {
      displayName: 'BaseRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingCode: {
      displayName: 'ListingCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Refreshes the availability status of a listing from the external hotel inventory source and updates availabilityRefreshedAt.
   */
  export interface Params {
    readonly availabilityRefreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly baseRate: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refreshes the availability status of a listing from the external hotel inventory source and updates availabilityRefreshedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshYadoyaListingAvailability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshYadoyaListingAvailability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refreshes the availability status of a listing from the external hotel inventory source and updates availabilityRefreshedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [availabilityRefreshedAt]
 * @param {ActionParam.PrimitiveType<"double">} baseRate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} listingCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshYadoyaListingAvailability extends ActionDefinition<refreshYadoyaListingAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshYadoyaListingAvailability';
    description: 'Refreshes the availability status of a listing from the external hotel inventory source and updates availabilityRefreshedAt.';
    displayName: 'Refresh Listing Availability';
    modifiedEntities: {
      YadoyaListing: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshYadoyaListingAvailability.ParamsDefinition;
    rid: 'ri.action.refresh-yadoya-listing-availability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-yadoya-listing-availability';

    signatures: refreshYadoyaListingAvailability.Signatures;
  };
  apiName: 'refreshYadoyaListingAvailability';
  type: 'action';
  unsanitizedApiName: 'refresh-yadoya-listing-availability';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshYadoyaListingAvailability: refreshYadoyaListingAvailability = {
  apiName: 'refreshYadoyaListingAvailability',
  type: 'action',
  unsanitizedApiName: 'refresh-yadoya-listing-availability',
  osdkMetadata: $osdkMetadata,
};
