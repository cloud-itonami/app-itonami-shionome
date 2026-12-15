import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-shionome under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCapitalFlowBucket = defineObject({
  apiName: "CapitalFlowBucket",
  displayName: "Capital Flow Bucket",
  pluralDisplayName: "Capital Flow Buckets",
  description: "A single asset-class or region bucket that capital can flow into or out of, representing one node in the flow-graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bucketCode: str(),
    assetClass: str(),
    region: str(),
    netFlowAmount: dbl(),
    inflowConcentration: dbl(),
    lastObservedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRotationPair = defineObject({
  apiName: "RotationPair",
  displayName: "Rotation Pair",
  pluralDisplayName: "Rotation Pairs",
  description: "A ranked pair of buckets representing observed capital movement from one bucket to another (どこからどこへ).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceBucketCode: str(),
    targetBucketCode: str(),
    flowMagnitude: dbl(),
    rankScore: dbl(),
    confidenceLevel: dbl(),
    firstDetectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegimeObservation = defineObject({
  apiName: "RegimeObservation",
  displayName: "Regime Observation",
  pluralDisplayName: "Regime Observations",
  description: "A snapshot of the prevailing market regime derived from aggregate capital-flow patterns across all buckets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeLabel: str(),
    regimeScore: dbl(),
    dominantFlowDirection: str(),
    crowdingIndex: dbl(),
    observedAt: ts(),
    isTransitioning: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkPost = defineObject({
  apiName: "NetworkPost",
  displayName: "Network Post",
  pluralDisplayName: "Network Posts",
  description: "A dry-run social post narrating the aggregate capital-flow picture for observational purposes only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postText: str(),
    narrativeType: str(),
    referencedBucketCodes: str(),
    generatedAt: ts(),
    isPublished: bool(),
    engagementScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStockPyramid = defineObject({
  apiName: "StockPyramid",
  displayName: "Stock Pyramid",
  pluralDisplayName: "Stock Pyramids",
  description: "The money-and-markets sizing view representing the aggregate stock of capital across all buckets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalStockAmount: dbl(),
    largestBucketCode: str(),
    smallestBucketCode: str(),
    pyramidRatio: dbl(),
    snapshotAt: ts(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowGraphEdge = defineObject({
  apiName: "FlowGraphEdge",
  displayName: "Flow Graph Edge",
  pluralDisplayName: "Flow Graph Edges",
  description: "An edge in the capital-flow graph connecting two buckets, carrying observed flow data and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeId: str(),
    sourceBucketCode: str(),
    targetBucketCode: str(),
    flowWeight: dbl(),
    edgeType: str(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBucketHasRotationPair = defineLink({
  apiName: "bucketHasRotationPair",
  one: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "rotationPairs",
      displayName: "rotationPairs",
      pluralDisplayName: "rotationPairs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRotationPair,
    metadata: {
      apiName: "sourceOrTargetBucket",
      displayName: "sourceOrTargetBucket",
      pluralDisplayName: "sourceOrTargetBucket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegimeObservesBuckets = defineLink({
  apiName: "regimeObservesBuckets",
  one: {
    object: objRegimeObservation,
    metadata: {
      apiName: "observedBuckets",
      displayName: "observedBuckets",
      pluralDisplayName: "observedBuckets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "regimeObservations",
      displayName: "regimeObservations",
      pluralDisplayName: "regimeObservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNetworkPostReferencesBucket = defineLink({
  apiName: "networkPostReferencesBucket",
  one: {
    object: objNetworkPost,
    metadata: {
      apiName: "referencedBuckets",
      displayName: "referencedBuckets",
      pluralDisplayName: "referencedBuckets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "networkPosts",
      displayName: "networkPosts",
      pluralDisplayName: "networkPosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowGraphEdgeConnectsBuckets = defineLink({
  apiName: "flowGraphEdgeConnectsBuckets",
  one: {
    object: objFlowGraphEdge,
    metadata: {
      apiName: "connectedBuckets",
      displayName: "connectedBuckets",
      pluralDisplayName: "connectedBuckets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "flowGraphEdges",
      displayName: "flowGraphEdges",
      pluralDisplayName: "flowGraphEdges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStockPyramidCoversBuckets = defineLink({
  apiName: "stockPyramidCoversBuckets",
  one: {
    object: objStockPyramid,
    metadata: {
      apiName: "coveredBuckets",
      displayName: "coveredBuckets",
      pluralDisplayName: "coveredBuckets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "stockPyramids",
      displayName: "stockPyramids",
      pluralDisplayName: "stockPyramids",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestCapitalFlowObservation = defineCreateObjectAction({
  objectType: objCapitalFlowBucket,
  apiName: "ingest-capital-flow-observation",
  displayName: "Ingest Capital Flow Observation",
  description: "Ingest a new capital-flow observation for a bucket, updating net flow amount, inflow concentration, and last observed timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bucketCode: reqStr(),
    assetClass: reqStr(),
    region: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectRotationPair = defineCreateObjectAction({
  objectType: objRotationPair,
  apiName: "detect-rotation-pair",
  displayName: "Detect Rotation Pair",
  description: "Create or update a rotation pair when capital movement between two buckets is detected and ranked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceBucketCode: reqStr(),
    targetBucketCode: reqStr(),
    flowMagnitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateRegimeObservation = defineCreateObjectAction({
  objectType: objRegimeObservation,
  apiName: "evaluate-regime-observation",
  displayName: "Evaluate Regime Observation",
  description: "Compute and record a new regime observation based on aggregate flow patterns across all buckets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regimeLabel: reqStr(),
    regimeScore: reqDbl(),
    dominantFlowDirection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateNetworkPost = defineCreateObjectAction({
  objectType: objNetworkPost,
  apiName: "generate-network-post",
  displayName: "Generate Network Post",
  description: "Generate a dry-run social post narrating the current capital-flow picture from available observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postText: reqStr(),
    narrativeType: reqStr(),
    referencedBucketCodes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshStockPyramid = defineCreateObjectAction({
  objectType: objStockPyramid,
  apiName: "refresh-stock-pyramid",
  displayName: "Refresh Stock Pyramid",
  description: "Recompute the stock pyramid snapshot reflecting current aggregate capital stocks across all buckets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalStockAmount: reqDbl(),
    largestBucketCode: reqStr(),
    smallestBucketCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFlowGraphEdge = defineCreateObjectAction({
  objectType: objFlowGraphEdge,
  apiName: "update-flow-graph-edge",
  displayName: "Update Flow Graph Edge",
  description: "Create or update an edge in the capital-flow graph connecting two buckets with observed flow data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edgeId: reqStr(),
    sourceBucketCode: reqStr(),
    targetBucketCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
