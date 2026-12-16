import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCapitalFlowObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetClass: {
      displayName: 'AssetClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bucketLabel: {
      displayName: 'BucketLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inflowConcentration: {
      displayName: 'InflowConcentration';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isCrowded: {
      displayName: 'IsCrowded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netFlowAmount: {
      displayName: 'NetFlowAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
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
   * Ingests a new capital-flow observation and updates the net flow, concentration, and crowding status of the target bucket.
   */
  export interface Params {
    readonly assetClass: ActionParam.PrimitiveType<'string'>;

    readonly bucketLabel: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inflowConcentration?: ActionParam.PrimitiveType<'double'> | null;

    readonly isCrowded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netFlowAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new capital-flow observation and updates the net flow, concentration, and crowding status of the target bucket.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCapitalFlowObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCapitalFlowObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new capital-flow observation and updates the net flow, concentration, and crowding status of the target bucket.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetClass
 * @param {ActionParam.PrimitiveType<"string">} bucketLabel
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [inflowConcentration]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCrowded]
 * @param {ActionParam.PrimitiveType<"double">} [netFlowAmount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCapitalFlowObservation extends ActionDefinition<ingestCapitalFlowObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCapitalFlowObservation';
    description: 'Ingests a new capital-flow observation and updates the net flow, concentration, and crowding status of the target bucket.';
    displayName: 'Ingest Capital Flow Observation';
    modifiedEntities: {
      CapitalFlowBucket: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCapitalFlowObservation.ParamsDefinition;
    rid: 'ri.action.ingest-capital-flow-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-capital-flow-observation';

    signatures: ingestCapitalFlowObservation.Signatures;
  };
  apiName: 'ingestCapitalFlowObservation';
  type: 'action';
  unsanitizedApiName: 'ingest-capital-flow-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCapitalFlowObservation: ingestCapitalFlowObservation = {
  apiName: 'ingestCapitalFlowObservation',
  type: 'action',
  unsanitizedApiName: 'ingest-capital-flow-observation',
  osdkMetadata: $osdkMetadata,
};
