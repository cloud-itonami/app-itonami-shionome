export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shionome" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shionome-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shionomecapitalflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShionome" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shionome Capital-Flow Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for observing cross-asset capital-flow movements, rotation pairs, and regime shifts across equities, bonds, credit, commodities, FX, crypto, real estate, and cash buckets." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shionomeCapitalFlowToRepositoryAnchor",
    "fromObject": "CapitalFlowBucket",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shionomeCapitalFlowToCanonicalParent",
    "fromObject": "CapitalFlowBucket",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/shionome-capital-flow-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CapitalFlowBucket": "entityId",
  "FlowGraphEdge": "entityId",
  "RotationPair": "entityId",
  "RegimeObservation": "entityId",
  "StockPyramid": "entityId",
  "NetworkPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-capital-flow-observation": {
    "objectType": "CapitalFlowBucket",
    "primaryKey": "entityId"
  },
  "update-flow-graph-edge": {
    "objectType": "FlowGraphEdge",
    "primaryKey": "entityId"
  },
  "detect-rotation-pair": {
    "objectType": "RotationPair",
    "primaryKey": "entityId"
  },
  "evaluate-regime-observation": {
    "objectType": "RegimeObservation",
    "primaryKey": "entityId"
  },
  "refresh-stock-pyramid": {
    "objectType": "StockPyramid",
    "primaryKey": "entityId"
  },
  "generate-network-post": {
    "objectType": "NetworkPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
