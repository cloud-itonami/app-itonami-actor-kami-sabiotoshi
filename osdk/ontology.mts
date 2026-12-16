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

export const objRustyItem = defineObject({
  apiName: "RustyItem",
  displayName: "Rusty Item",
  pluralDisplayName: "Rusty Items",
  description: "A vintage item in the KAMI wash catalog that carries rust zones and is targeted for restoration by players.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    itemEra: str(),
    rustCoveragePercent: dbl(),
    restorationScore: int(),
    isFullyRestored: bool(),
    catalogedAt: ts(),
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

export const objRustZone = defineObject({
  apiName: "RustZone",
  displayName: "Rust Zone",
  pluralDisplayName: "Rust Zones",
  description: "A specific geographic or logical zone on a rusty item where rust accumulation is scored and monitored.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneLabel: str(),
    severityLevel: int(),
    washPressureKpa: dbl(),
    lastScoredAt: ts(),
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

export const objPlayerSession = defineObject({
  apiName: "PlayerSession",
  displayName: "Player Session",
  pluralDisplayName: "Player Sessions",
  description: "A governed session record tracking a player's interaction with the KAMI wash game.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    playerHandle: str(),
    sessionStartedAt: ts(),
    washAttemptsCount: int(),
    isActive: bool(),
    totalScore: dbl(),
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

export const objSocialPipeline = defineObject({
  apiName: "SocialPipeline",
  displayName: "Social Pipeline",
  pluralDisplayName: "Social Pipelines",
  description: "A governed pipeline that derives social signals and engagement metrics from player and item interactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    triggerSource: str(),
    isEgressPermitted: bool(),
    lastRunAt: ts(),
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The governed manifest record for the kami-sabiotoshi resident actor, declaring capabilities and graph labels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    actorRole: str(),
    capabilities: str(),
    manifestUpdatedAt: ts(),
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

export const linkRustZoneBelongsToItem = defineLink({
  apiName: "rustZoneBelongsToItem",
  one: {
    object: objRustZone,
    metadata: {
      apiName: "rustZones",
      displayName: "rustZones",
      pluralDisplayName: "rustZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRustyItem,
    metadata: {
      apiName: "parentItem",
      displayName: "parentItem",
      pluralDisplayName: "parentItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlayerSessionTargetsItem = defineLink({
  apiName: "playerSessionTargetsItem",
  one: {
    object: objPlayerSession,
    metadata: {
      apiName: "targetedItems",
      displayName: "targetedItems",
      pluralDisplayName: "targetedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRustyItem,
    metadata: {
      apiName: "sessionRecord",
      displayName: "sessionRecord",
      pluralDisplayName: "sessionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPipelineProcessesSession = defineLink({
  apiName: "socialPipelineProcessesSession",
  one: {
    object: objSocialPipeline,
    metadata: {
      apiName: "processedSessions",
      displayName: "processedSessions",
      pluralDisplayName: "processedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlayerSession,
    metadata: {
      apiName: "sourcePipeline",
      displayName: "sourcePipeline",
      pluralDisplayName: "sourcePipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestGovernsPipeline = defineLink({
  apiName: "actorManifestGovernsPipeline",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "governedPipelines",
      displayName: "governedPipelines",
      pluralDisplayName: "governedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPipeline,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRustZoneScoredBySession = defineLink({
  apiName: "rustZoneScoredBySession",
  one: {
    object: objRustZone,
    metadata: {
      apiName: "scoringSessions",
      displayName: "scoringSessions",
      pluralDisplayName: "scoringSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlayerSession,
    metadata: {
      apiName: "scoredZone",
      displayName: "scoredZone",
      pluralDisplayName: "scoredZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiSabiotoshiActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiSabiotoshiActorGovernedRecords",
      displayName: "kamiSabiotoshiActorGovernedRecords",
      pluralDisplayName: "kamiSabiotoshiActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRustyItem,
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
  apiName: "kamiSabiotoshiActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiSabiotoshiActorDomainItems",
      displayName: "kamiSabiotoshiActorDomainItems",
      pluralDisplayName: "kamiSabiotoshiActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRustyItem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateRustyItem = defineCreateObjectAction({
  objectType: objRustyItem,
  apiName: "create-rusty-item",
  displayName: "Create Rusty Item",
  description: "Registers a new vintage item into the KAMI wash catalog with initial rust coverage and era metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    itemEra: reqStr(),
    rustCoveragePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreRustZone = defineCreateObjectAction({
  objectType: objRustZone,
  apiName: "score-rust-zone",
  displayName: "Score Rust Zone",
  description: "Applies wash pressure scoring to a rust zone, updating severity level and recording the last scored timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneLabel: reqStr(),
    severityLevel: reqInt(),
    washPressureKpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartPlayerSession = defineCreateObjectAction({
  objectType: objPlayerSession,
  apiName: "start-player-session",
  displayName: "Start Player Session",
  description: "Initiates a new governed player session for a KAMI wash game participant, linking to targeted items.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    playerHandle: reqStr(),
    sessionStartedAt: reqTs(),
    washAttemptsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerSocialPipeline = defineCreateObjectAction({
  objectType: objSocialPipeline,
  apiName: "trigger-social-pipeline",
  displayName: "Trigger Social Pipeline",
  description: "Executes a social derivation pipeline from a trigger source event, respecting egress and validation digest constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    triggerSource: reqStr(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "update-actor-manifest",
  displayName: "Update Actor Manifest",
  description: "Applies a governed update to the kami-sabiotoshi actor manifest record, refreshing capabilities and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    actorRole: reqStr(),
    capabilities: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
