import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CapitalFlowBucket } from './CapitalFlowBucket.js';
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

export namespace RotationPair {
  export type PropertyKeys =
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'firstDetectedAt'
    | 'flowMagnitude'
    | 'governanceStatus'
    | 'rankScore'
    | 'sourceBucketCode'
    | 'targetBucketCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceOrTargetBucket: $SingleLinkAccessor<CapitalFlowBucket>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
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
     *   display name: 'FirstDetectedAt'
     */
    readonly firstDetectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowMagnitude'
     */
    readonly flowMagnitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RankScore'
     */
    readonly rankScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceBucketCode'
     */
    readonly sourceBucketCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetBucketCode'
     */
    readonly targetBucketCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RotationPair, RotationPair.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RotationPair.Props = keyof RotationPair.Props,
  > = $Osdk.Instance<RotationPair, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RotationPair.Props = keyof RotationPair.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RotationPair extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RotationPair';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RotationPair.ObjectSet;
    props: RotationPair.Props;
    linksType: RotationPair.Links;
    strictProps: RotationPair.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RotationPair';
    description: 'A ranked pair of buckets representing observed capital movement from one bucket to another (どこからどこへ).';
    displayName: 'Rotation Pair';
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
      sourceOrTargetBucket: $ObjectMetadata.Link<CapitalFlowBucket, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FirstDetectedAt'
       */
      firstDetectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowMagnitude'
       */
      flowMagnitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RankScore'
       */
      rankScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceBucketCode'
       */
      sourceBucketCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetBucketCode'
       */
      targetBucketCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RotationPair';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RotationPair = {
  type: 'object',
  apiName: 'RotationPair',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RotationPair',
  },
} satisfies RotationPair & { internalDoNotUseMetadata: { rid: string } } as RotationPair;
