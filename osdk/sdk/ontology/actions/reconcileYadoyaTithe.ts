import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileYadoyaTithe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    titheAmount: {
      displayName: 'TitheAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tithePeriod: {
      displayName: 'TithePeriod';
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
   * Marks a tithe record as reconciled against platform revenue for the given billing period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled: ActionParam.PrimitiveType<'boolean'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly titheAmount: ActionParam.PrimitiveType<'double'>;

    readonly tithePeriod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a tithe record as reconciled against platform revenue for the given billing period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileYadoyaTithe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileYadoyaTithe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a tithe record as reconciled against platform revenue for the given billing period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isReconciled
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"double">} titheAmount
 * @param {ActionParam.PrimitiveType<"string">} tithePeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileYadoyaTithe extends ActionDefinition<reconcileYadoyaTithe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileYadoyaTithe';
    description: 'Marks a tithe record as reconciled against platform revenue for the given billing period.';
    displayName: 'Reconcile Tithe';
    modifiedEntities: {
      YadoyaTitheRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileYadoyaTithe.ParamsDefinition;
    rid: 'ri.action.reconcile-yadoya-tithe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-yadoya-tithe';

    signatures: reconcileYadoyaTithe.Signatures;
  };
  apiName: 'reconcileYadoyaTithe';
  type: 'action';
  unsanitizedApiName: 'reconcile-yadoya-tithe';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileYadoyaTithe: reconcileYadoyaTithe = {
  apiName: 'reconcileYadoyaTithe',
  type: 'action',
  unsanitizedApiName: 'reconcile-yadoya-tithe',
  osdkMetadata: $osdkMetadata,
};
