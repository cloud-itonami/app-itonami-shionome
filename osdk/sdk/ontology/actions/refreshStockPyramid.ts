import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshStockPyramid {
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
    isStale: {
      displayName: 'IsStale';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    largestBucketCode: {
      displayName: 'LargestBucketCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pyramidRatio: {
      displayName: 'PyramidRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    smallestBucketCode: {
      displayName: 'SmallestBucketCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotAt: {
      displayName: 'SnapshotAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalStockAmount: {
      displayName: 'TotalStockAmount';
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
   * Recompute the stock pyramid snapshot reflecting current aggregate capital stocks across all buckets.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly largestBucketCode: ActionParam.PrimitiveType<'string'>;

    readonly pyramidRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly smallestBucketCode: ActionParam.PrimitiveType<'string'>;

    readonly snapshotAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalStockAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the stock pyramid snapshot reflecting current aggregate capital stocks across all buckets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshStockPyramid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshStockPyramid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the stock pyramid snapshot reflecting current aggregate capital stocks across all buckets.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isStale]
 * @param {ActionParam.PrimitiveType<"string">} largestBucketCode
 * @param {ActionParam.PrimitiveType<"double">} [pyramidRatio]
 * @param {ActionParam.PrimitiveType<"string">} smallestBucketCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotAt]
 * @param {ActionParam.PrimitiveType<"double">} totalStockAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshStockPyramid extends ActionDefinition<refreshStockPyramid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshStockPyramid';
    description: 'Recompute the stock pyramid snapshot reflecting current aggregate capital stocks across all buckets.';
    displayName: 'Refresh Stock Pyramid';
    modifiedEntities: {
      StockPyramid: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshStockPyramid.ParamsDefinition;
    rid: 'ri.action.refresh-stock-pyramid';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-stock-pyramid';

    signatures: refreshStockPyramid.Signatures;
  };
  apiName: 'refreshStockPyramid';
  type: 'action';
  unsanitizedApiName: 'refresh-stock-pyramid';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshStockPyramid: refreshStockPyramid = {
  apiName: 'refreshStockPyramid',
  type: 'action',
  unsanitizedApiName: 'refresh-stock-pyramid',
  osdkMetadata: $osdkMetadata,
};
