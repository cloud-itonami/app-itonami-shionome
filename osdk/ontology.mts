import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCapitalFlowBucket = defineObject({
  apiName: "CapitalFlowBucket",
  displayName: "Capital Flow Bucket",
  pluralDisplayName: "Capital Flow Buckets",
  description: "A named asset-class or region bucket that receives or emits capital flow within the observatory graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bucketLabel: str(),
    assetClass: str(),
    regionCode: str(),
    netFlowAmount: dbl(),
    inflowConcentration: dbl(),
    isCrowded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowGraphEdge = defineObject({
  apiName: "FlowGraphEdge",
  displayName: "Flow Graph Edge",
  pluralDisplayName: "Flow Graph Edges",
  description: "A directed edge in the capital-flow graph representing observed movement of capital between two buckets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceBucketId: str(),
    targetBucketId: str(),
    flowMagnitude: dbl(),
    flowDirection: str(),
    confidenceScore: dbl(),
    edgeState: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRotationPair = defineObject({
  apiName: "RotationPair",
  displayName: "Rotation Pair",
  pluralDisplayName: "Rotation Pairs",
  description: "A ranked pair of buckets representing a detected capital rotation (どこからどこへ — from where to where).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceBucketLabel: str(),
    targetBucketLabel: str(),
    rank: int(),
    rotationStrength: dbl(),
    isConfirmed: bool(),
    detectedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegimeObservation = defineObject({
  apiName: "RegimeObservation",
  displayName: "Regime Observation",
  pluralDisplayName: "Regime Observations",
  description: "An observation of the current market regime derived from aggregate capital-flow patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regimeLabel: str(),
    observationWindow: str(),
    crowdingIndex: dbl(),
    flowDiversity: dbl(),
    isTransition: bool(),
    observedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStockPyramid = defineObject({
  apiName: "StockPyramid",
  displayName: "Stock Pyramid",
  pluralDisplayName: "Stock Pyramids",
  description: "A hierarchical pyramid structure representing the layered distribution of capital across asset classes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pyramidLevel: int(),
    layerLabel: str(),
    capitalWeight: dbl(),
    isApex: bool(),
    refreshedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    postBody: str(),
    narrativeTone: str(),
    referencedBucketCount: int(),
    isDryRun: bool(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBucketOutflowEdge = defineLink({
  apiName: "bucketOutflowEdge",
  one: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "outflowEdges",
      displayName: "outflowEdges",
      pluralDisplayName: "outflowEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowGraphEdge,
    metadata: {
      apiName: "sourceBucket",
      displayName: "sourceBucket",
      pluralDisplayName: "sourceBucket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeRotationPair = defineLink({
  apiName: "edgeRotationPair",
  one: {
    object: objFlowGraphEdge,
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
      apiName: "sourceEdge",
      displayName: "sourceEdge",
      pluralDisplayName: "sourceEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRotationRegimeObservation = defineLink({
  apiName: "rotationRegimeObservation",
  one: {
    object: objRotationPair,
    metadata: {
      apiName: "regimeObservations",
      displayName: "regimeObservations",
      pluralDisplayName: "regimeObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegimeObservation,
    metadata: {
      apiName: "sourceRotationPair",
      displayName: "sourceRotationPair",
      pluralDisplayName: "sourceRotationPair",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBucketPyramidLayer = defineLink({
  apiName: "bucketPyramidLayer",
  one: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "pyramidLayers",
      displayName: "pyramidLayers",
      pluralDisplayName: "pyramidLayers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStockPyramid,
    metadata: {
      apiName: "sourceBucket",
      displayName: "sourceBucket",
      pluralDisplayName: "sourceBucket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegimeNetworkPost = defineLink({
  apiName: "regimeNetworkPost",
  one: {
    object: objRegimeObservation,
    metadata: {
      apiName: "networkPosts",
      displayName: "networkPosts",
      pluralDisplayName: "networkPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkPost,
    metadata: {
      apiName: "sourceRegimeObservation",
      displayName: "sourceRegimeObservation",
      pluralDisplayName: "sourceRegimeObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shionomeCapitalFlowToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shionomeCapitalFlowGovernedRecords",
      displayName: "shionomeCapitalFlowGovernedRecords",
      pluralDisplayName: "shionomeCapitalFlowGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "shionomeCapitalFlowToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shionomeCapitalFlowDomainItems",
      displayName: "shionomeCapitalFlowDomainItems",
      pluralDisplayName: "shionomeCapitalFlowDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalFlowBucket,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestCapitalFlowObservation = defineCreateObjectAction({
  objectType: objCapitalFlowBucket,
  apiName: "ingest-capital-flow-observation",
  displayName: "Ingest Capital Flow Observation",
  description: "Ingests a new capital-flow observation and updates the net flow, concentration, and crowding status of the target bucket.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bucketLabel: reqStr(),
    assetClass: reqStr(),
    regionCode: reqStr(),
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
  description: "Updates the flow magnitude, confidence score, and state of an existing flow graph edge between buckets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceBucketId: reqStr(),
    targetBucketId: reqStr(),
    flowMagnitude: reqDbl(),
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
  description: "Analyzes flow graph edges to detect and rank capital rotation pairs (どこからどこへ) between asset-class buckets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceBucketLabel: reqStr(),
    targetBucketLabel: reqStr(),
    rank: reqInt(),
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
  description: "Evaluates aggregate flow patterns to classify the current market regime and compute crowding and diversity indices.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regimeLabel: reqStr(),
    observationWindow: reqStr(),
    crowdingIndex: reqDbl(),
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
  description: "Recalculates the hierarchical capital distribution across pyramid levels based on the latest bucket flow data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pyramidLevel: reqInt(),
    layerLabel: reqStr(),
    capitalWeight: reqDbl(),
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
  description: "Generates a dry-run social post narrating the aggregate capital-flow picture from the latest regime observation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postBody: reqStr(),
    narrativeTone: reqStr(),
    referencedBucketCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
