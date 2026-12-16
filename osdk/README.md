<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yadoya — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yadoya-v1`
- **Display Name**: Yadoya Hotel Booking Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yadoyaHotelBookingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yadoyaHotelBookingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `YadoyaProperty` (PK: `entityId`) — A physical hotel or accommodation facility registered on the Yadoya platform, with ISIC classification and availability metadata.
- `YadoyaListing` (PK: `entityId`) — A bookable room-rate combination for a property, representing a specific date range and pricing tier.
- `YadoyaBookingSession` (PK: `entityId`) — An ephemeral booking session initiated by either an AI Agent via MCP or a human user through the Web UI.
- `YadoyaReservation` (PK: `entityId`) — A confirmed hotel reservation resulting from a completed booking session.
- `YadoyaSettlement` (PK: `entityId`) — A financial settlement record for a confirmed reservation, tracking affiliate commission and payment flow.
- `YadoyaTitheRecord` (PK: `entityId`) — A tithe or tithe-obligation record tracking revenue distribution per business plan phase.
