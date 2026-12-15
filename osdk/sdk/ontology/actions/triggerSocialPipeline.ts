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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    outputCount: {
      displayName: 'OutputCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerType: {
      displayName: 'TriggerType';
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
   * Manually triggers the derive:social pipeline to process recent player sessions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly outputCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly triggerType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Manually triggers the derive:social pipeline to process recent player sessions.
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
 * Manually triggers the derive:social pipeline to process recent player sessions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRunAt
 * @param {ActionParam.PrimitiveType<"integer">} [outputCount]
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"string">} triggerType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerSocialPipeline extends ActionDefinition<triggerSocialPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerSocialPipeline';
    description: 'Manually triggers the derive:social pipeline to process recent player sessions.';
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
