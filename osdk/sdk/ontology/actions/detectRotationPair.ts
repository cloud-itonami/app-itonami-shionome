import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace detectRotationPair {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    firstDetectedAt: {
      displayName: 'FirstDetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    flowMagnitude: {
      displayName: 'FlowMagnitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rankScore: {
      displayName: 'RankScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceBucketCode: {
      displayName: 'SourceBucketCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetBucketCode: {
      displayName: 'TargetBucketCode';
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
   * Create or update a rotation pair when capital movement between two buckets is detected and ranked.
   */
  export interface Params {
    readonly confidenceLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstDetectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly flowMagnitude: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rankScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceBucketCode: ActionParam.PrimitiveType<'string'>;

    readonly targetBucketCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a rotation pair when capital movement between two buckets is detected and ranked.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: detectRotationPair.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<detectRotationPair.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a rotation pair when capital movement between two buckets is detected and ranked.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstDetectedAt]
 * @param {ActionParam.PrimitiveType<"double">} flowMagnitude
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [rankScore]
 * @param {ActionParam.PrimitiveType<"string">} sourceBucketCode
 * @param {ActionParam.PrimitiveType<"string">} targetBucketCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface detectRotationPair extends ActionDefinition<detectRotationPair.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'detectRotationPair';
    description: 'Create or update a rotation pair when capital movement between two buckets is detected and ranked.';
    displayName: 'Detect Rotation Pair';
    modifiedEntities: {
      RotationPair: {
        created: true;
        modified: false;
      };
    };
    parameters: detectRotationPair.ParamsDefinition;
    rid: 'ri.action.detect-rotation-pair';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'detect-rotation-pair';

    signatures: detectRotationPair.Signatures;
  };
  apiName: 'detectRotationPair';
  type: 'action';
  unsanitizedApiName: 'detect-rotation-pair';
  osdkMetadata: typeof $osdkMetadata;
}

export const detectRotationPair: detectRotationPair = {
  apiName: 'detectRotationPair',
  type: 'action',
  unsanitizedApiName: 'detect-rotation-pair',
  osdkMetadata: $osdkMetadata,
};
