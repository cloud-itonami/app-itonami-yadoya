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
    availableNights: {
      displayName: 'AvailableNights';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPriceUpdate: {
      displayName: 'LastPriceUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nightlyRate: {
      displayName: 'NightlyRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    roomType: {
      displayName: 'RoomType';
      multiplicity: false;
      nullable: false;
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
   * Updates availableNights and isAvailable for a listing based on current inventory sync.
   */
  export interface Params {
    readonly availableNights: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPriceUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nightlyRate: ActionParam.PrimitiveType<'double'>;

    readonly roomType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates availableNights and isAvailable for a listing based on current inventory sync.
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
 * Updates availableNights and isAvailable for a listing based on current inventory sync.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} availableNights
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPriceUpdate]
 * @param {ActionParam.PrimitiveType<"double">} nightlyRate
 * @param {ActionParam.PrimitiveType<"string">} roomType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshYadoyaListingAvailability extends ActionDefinition<refreshYadoyaListingAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshYadoyaListingAvailability';
    description: 'Updates availableNights and isAvailable for a listing based on current inventory sync.';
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
