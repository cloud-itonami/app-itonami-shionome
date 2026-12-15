import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RotationPair } from './RotationPair.js';
import type { RegimeObservation } from './RegimeObservation.js';
import type { NetworkPost } from './NetworkPost.js';
import type { FlowGraphEdge } from './FlowGraphEdge.js';
import type { StockPyramid } from './StockPyramid.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CapitalFlowBucket {
  export type PropertyKeys =
    | 'assetClass'
    | 'bucketCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'inflowConcentration'
    | 'lastObservedAt'
    | 'netFlowAmount'
    | 'region'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly flowGraphEdges: $SingleLinkAccessor<FlowGraphEdge>;
    readonly networkPosts: $SingleLinkAccessor<NetworkPost>;
    readonly regimeObservations: $SingleLinkAccessor<RegimeObservation>;
    readonly rotationPairs: RotationPair.ObjectSet;
    readonly stockPyramids: $SingleLinkAccessor<StockPyramid>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetClass'
     */
    readonly assetClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BucketCode'
     */
    readonly bucketCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InflowConcentration'
     */
    readonly inflowConcentration: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastObservedAt'
     */
    readonly lastObservedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetFlowAmount'
     */
    readonly netFlowAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Region'
     */
    readonly region: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CapitalFlowBucket, CapitalFlowBucket.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapitalFlowBucket.Props = keyof CapitalFlowBucket.Props,
  > = $Osdk.Instance<CapitalFlowBucket, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapitalFlowBucket.Props = keyof CapitalFlowBucket.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CapitalFlowBucket extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CapitalFlowBucket';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CapitalFlowBucket.ObjectSet;
    props: CapitalFlowBucket.Props;
    linksType: CapitalFlowBucket.Links;
    strictProps: CapitalFlowBucket.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CapitalFlowBucket';
    description: 'A single asset-class or region bucket that capital can flow into or out of, representing one node in the flow-graph.';
    displayName: 'Capital Flow Bucket';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      flowGraphEdges: $ObjectMetadata.Link<FlowGraphEdge, false>;
      networkPosts: $ObjectMetadata.Link<NetworkPost, false>;
      regimeObservations: $ObjectMetadata.Link<RegimeObservation, false>;
      rotationPairs: $ObjectMetadata.Link<RotationPair, true>;
      stockPyramids: $ObjectMetadata.Link<StockPyramid, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetClass'
       */
      assetClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BucketCode'
       */
      bucketCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InflowConcentration'
       */
      inflowConcentration: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastObservedAt'
       */
      lastObservedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetFlowAmount'
       */
      netFlowAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Region'
       */
      region: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CapitalFlowBucket';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CapitalFlowBucket = {
  type: 'object',
  apiName: 'CapitalFlowBucket',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CapitalFlowBucket',
  },
} satisfies CapitalFlowBucket & { internalDoNotUseMetadata: { rid: string } } as CapitalFlowBucket;
