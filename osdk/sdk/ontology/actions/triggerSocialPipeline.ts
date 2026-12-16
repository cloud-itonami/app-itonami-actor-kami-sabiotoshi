import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerSocialPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEgressPermitted: {
      displayName: 'IsEgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    triggerSource: {
      displayName: 'TriggerSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a social derivation pipeline from a trigger source event, respecting egress and validation digest constraints.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEgressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly triggerSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a social derivation pipeline from a trigger source event, respecting egress and validation digest constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerSocialPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerSocialPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a social derivation pipeline from a trigger source event, respecting egress and validation digest constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEgressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} triggerSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerSocialPipeline extends ActionDefinition<triggerSocialPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerSocialPipeline';
    description: 'Executes a social derivation pipeline from a trigger source event, respecting egress and validation digest constraints.';
    displayName: 'Trigger Social Pipeline';
    modifiedEntities: {
      SocialPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerSocialPipeline.ParamsDefinition;
    rid: 'ri.action.trigger-social-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-social-pipeline';

    signatures: triggerSocialPipeline.Signatures;
  };
  apiName: 'triggerSocialPipeline';
  type: 'action';
  unsanitizedApiName: 'trigger-social-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerSocialPipeline: triggerSocialPipeline = {
  apiName: 'triggerSocialPipeline',
  type: 'action',
  unsanitizedApiName: 'trigger-social-pipeline',
  osdkMetadata: $osdkMetadata,
};
