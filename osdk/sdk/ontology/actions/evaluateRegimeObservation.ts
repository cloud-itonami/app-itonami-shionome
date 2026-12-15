import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateRegimeObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crowdingIndex: {
      displayName: 'CrowdingIndex';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dominantFlowDirection: {
      displayName: 'DominantFlowDirection';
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
    isTransitioning: {
      displayName: 'IsTransitioning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regimeLabel: {
      displayName: 'RegimeLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regimeScore: {
      displayName: 'RegimeScore';
      multiplicity: false;
      nullable: false;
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
   * Compute and record a new regime observation based on aggregate flow patterns across all buckets.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crowdingIndex?: ActionParam.PrimitiveType<'double'> | null;

    readonly dominantFlowDirection: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTransitioning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regimeLabel: ActionParam.PrimitiveType<'string'>;

    readonly regimeScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute and record a new regime observation based on aggregate flow patterns across all buckets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateRegimeObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateRegimeObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute and record a new regime observation based on aggregate flow patterns across all buckets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [crowdingIndex]
 * @param {ActionParam.PrimitiveType<"string">} dominantFlowDirection
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTransitioning]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} regimeLabel
 * @param {ActionParam.PrimitiveType<"double">} regimeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateRegimeObservation extends ActionDefinition<evaluateRegimeObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateRegimeObservation';
    description: 'Compute and record a new regime observation based on aggregate flow patterns across all buckets.';
    displayName: 'Evaluate Regime Observation';
    modifiedEntities: {
      RegimeObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateRegimeObservation.ParamsDefinition;
    rid: 'ri.action.evaluate-regime-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-regime-observation';

    signatures: evaluateRegimeObservation.Signatures;
  };
  apiName: 'evaluateRegimeObservation';
  type: 'action';
  unsanitizedApiName: 'evaluate-regime-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateRegimeObservation: evaluateRegimeObservation = {
  apiName: 'evaluateRegimeObservation',
  type: 'action',
  unsanitizedApiName: 'evaluate-regime-observation',
  osdkMetadata: $osdkMetadata,
};
