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
  description: "Common governed interface for cloud-itonami/app-itonami-actor-kami-sabiotoshi under ADR-2608130100 and ADR-0093.",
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

export const objRustyItem = defineObject({
  apiName: "RustyItem",
  displayName: "Rusty Item",
  pluralDisplayName: "Rusty Items",
  description: "A vintage item in the KAMI catalog that players can blast rust off to restore.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    itemCategory: str(),
    rustCoveragePercent: dbl(),
    originalPrice: dbl(),
    restoredPrice: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRustZone = defineObject({
  apiName: "RustZone",
  displayName: "Rust Zone",
  pluralDisplayName: "Rust Zones",
  description: "A scored region on a rusty item representing a cluster of rust patches with associated difficulty and point values.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneName: str(),
    difficultyTier: int(),
    pointValue: int(),
    surfaceAreaSqCm: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlayerSession = defineObject({
  apiName: "PlayerSession",
  displayName: "Player Session",
  pluralDisplayName: "Player Sessions",
  description: "A single gameplay session where a player uses the KAMI high-pressure wash to clean a rusty item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    playerHandle: str(),
    sessionStartedAt: ts(),
    sessionEndedAt: ts(),
    totalScore: int(),
    washPressureKpa: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPipeline = defineObject({
  apiName: "SocialPipeline",
  displayName: "Social Pipeline",
  pluralDisplayName: "Social Pipelines",
  description: "A governed social pipeline that processes player interactions and generates derived social signals around rusty items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    triggerType: str(),
    lastRunAt: ts(),
    outputCount: int(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The governed manifest record for the kami-sabiotoshi actor, defining capabilities, graph labels, and DID identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    familyRole: str(),
    capabilityCount: int(),
    manifestVersion: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkItemHasRustZone = defineLink({
  apiName: "itemHasRustZone",
  one: {
    object: objRustyItem,
    metadata: {
      apiName: "rustZones",
      displayName: "rustZones",
      pluralDisplayName: "rustZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRustZone,
    metadata: {
      apiName: "parentItem",
      displayName: "parentItem",
      pluralDisplayName: "parentItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionTargetsItem = defineLink({
  apiName: "sessionTargetsItem",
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

export const linkPipelineProcessesSession = defineLink({
  apiName: "pipelineProcessesSession",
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
      apiName: "pipelineRecord",
      displayName: "pipelineRecord",
      pluralDisplayName: "pipelineRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestDeclaresPipeline = defineLink({
  apiName: "manifestDeclaresPipeline",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "declaredPipelines",
      displayName: "declaredPipelines",
      pluralDisplayName: "declaredPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPipeline,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRustZoneBelongsToItem = defineLink({
  apiName: "rustZoneBelongsToItem",
  one: {
    object: objRustZone,
    metadata: {
      apiName: "belongingItems",
      displayName: "belongingItems",
      pluralDisplayName: "belongingItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRustyItem,
    metadata: {
      apiName: "zoneRecord",
      displayName: "zoneRecord",
      pluralDisplayName: "zoneRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateRustyItem = defineCreateObjectAction({
  objectType: objRustyItem,
  apiName: "create-rusty-item",
  displayName: "Create Rusty Item",
  description: "Creates a new rusty item record in the KAMI catalog with initial rust coverage and pricing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    itemCategory: reqStr(),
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
  description: "Updates the scoring state of a rust zone after a player session cleans patches within it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneName: reqStr(),
    difficultyTier: reqInt(),
    pointValue: reqInt(),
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
  description: "Initiates a new gameplay session for a player targeting a specific rusty item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    playerHandle: reqStr(),
    sessionStartedAt: reqTs(),
    sessionEndedAt: reqTs(),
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
  description: "Manually triggers the derive:social pipeline to process recent player sessions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    triggerType: reqStr(),
    lastRunAt: reqTs(),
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
  description: "Applies a versioned update to the actor manifest, modifying capabilities or graph labels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    familyRole: reqStr(),
    capabilityCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
