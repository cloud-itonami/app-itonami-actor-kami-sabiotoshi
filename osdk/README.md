<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-actor-kami-sabiotoshi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-kami-sabiotoshi-v1`
- **Display Name**: Kami Sabi-Otoshi Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiSabiotoshiActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiSabiotoshiActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `RustyItem` (PK: `entityId`) — A vintage item in the KAMI wash catalog that carries rust zones and is targeted for restoration by players.
- `RustZone` (PK: `entityId`) — A specific geographic or logical zone on a rusty item where rust accumulation is scored and monitored.
- `PlayerSession` (PK: `entityId`) — A governed session record tracking a player's interaction with the KAMI wash game.
- `SocialPipeline` (PK: `entityId`) — A governed pipeline that derives social signals and engagement metrics from player and item interactions.
- `ActorManifest` (PK: `entityId`) — The governed manifest record for the kami-sabiotoshi resident actor, declaring capabilities and graph labels.
