<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shionome — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shionome-v1`
- **Display Name**: Shionome Capital-Flow Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shionomeCapitalFlowToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shionomeCapitalFlowToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CapitalFlowBucket` (PK: `entityId`) — A named asset-class or region bucket that receives or emits capital flow within the observatory graph.
- `FlowGraphEdge` (PK: `entityId`) — A directed edge in the capital-flow graph representing observed movement of capital between two buckets.
- `RotationPair` (PK: `entityId`) — A ranked pair of buckets representing a detected capital rotation (どこからどこへ — from where to where).
- `RegimeObservation` (PK: `entityId`) — An observation of the current market regime derived from aggregate capital-flow patterns.
- `StockPyramid` (PK: `entityId`) — A hierarchical pyramid structure representing the layered distribution of capital across asset classes.
- `NetworkPost` (PK: `entityId`) — A dry-run social post narrating the aggregate capital-flow picture for observational purposes only.
