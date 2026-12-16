import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmYadoyaReservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkInDate: {
      displayName: 'CheckInDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutDate: {
      displayName: 'CheckOutDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    confirmationCode: {
      displayName: 'ConfirmationCode';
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
    guestCount: {
      displayName: 'GuestCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Marks a reservation as confirmed by the hotel, setting isConfirmed to true and assigning the confirmationCode.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkInDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly confirmationCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a reservation as confirmed by the hotel, setting isConfirmed to true and assigning the confirmationCode.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmYadoyaReservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmYadoyaReservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a reservation as confirmed by the hotel, setting isConfirmed to true and assigning the confirmationCode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInDate
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutDate
 * @param {ActionParam.PrimitiveType<"string">} confirmationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [guestCount]
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [totalAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmYadoyaReservation extends ActionDefinition<confirmYadoyaReservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmYadoyaReservation';
    description: 'Marks a reservation as confirmed by the hotel, setting isConfirmed to true and assigning the confirmationCode.';
    displayName: 'Confirm Reservation';
    modifiedEntities: {
      YadoyaReservation: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmYadoyaReservation.ParamsDefinition;
    rid: 'ri.action.confirm-yadoya-reservation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-yadoya-reservation';

    signatures: confirmYadoyaReservation.Signatures;
  };
  apiName: 'confirmYadoyaReservation';
  type: 'action';
  unsanitizedApiName: 'confirm-yadoya-reservation';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmYadoyaReservation: confirmYadoyaReservation = {
  apiName: 'confirmYadoyaReservation',
  type: 'action',
  unsanitizedApiName: 'confirm-yadoya-reservation',
  osdkMetadata: $osdkMetadata,
};
