import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateFlowGraphEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeId: {
      displayName: 'EdgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    edgeType: {
      displayName: 'EdgeType';
      multiplicity: false;
      nullable: true;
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
    flowWeight: {
      displayName: 'FlowWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdatedAt: {
      displayName: 'LastUpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Create or update an edge in the capital-flow graph connecting two buckets with observed flow data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeId: ActionParam.PrimitiveType<'string'>;

    readonly edgeType?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceBucketCode: ActionParam.PrimitiveType<'string'>;

    readonly targetBucketCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update an edge in the capital-flow graph connecting two buckets with observed flow data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateFlowGraphEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateFlowGraphEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update an edge in the capital-flow graph connecting two buckets with observed flow data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeId
 * @param {ActionParam.PrimitiveType<"string">} [edgeType]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flowWeight]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceBucketCode
 * @param {ActionParam.PrimitiveType<"string">} targetBucketCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateFlowGraphEdge extends ActionDefinition<updateFlowGraphEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateFlowGraphEdge';
    description: 'Create or update an edge in the capital-flow graph connecting two buckets with observed flow data.';
    displayName: 'Update Flow Graph Edge';
    modifiedEntities: {
      FlowGraphEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: updateFlowGraphEdge.ParamsDefinition;
    rid: 'ri.action.update-flow-graph-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-flow-graph-edge';

    signatures: updateFlowGraphEdge.Signatures;
  };
  apiName: 'updateFlowGraphEdge';
  type: 'action';
  unsanitizedApiName: 'update-flow-graph-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateFlowGraphEdge: updateFlowGraphEdge = {
  apiName: 'updateFlowGraphEdge',
  type: 'action',
  unsanitizedApiName: 'update-flow-graph-edge',
  osdkMetadata: $osdkMetadata,
};
