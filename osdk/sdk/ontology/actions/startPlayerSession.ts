import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startPlayerSession {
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    playerHandle: {
      displayName: 'PlayerHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionEndedAt: {
      displayName: 'SessionEndedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionStartedAt: {
      displayName: 'SessionStartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalScore: {
      displayName: 'TotalScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    washPressureKpa: {
      displayName: 'WashPressureKpa';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Initiates a new gameplay session for a player targeting a specific rusty item.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly playerHandle: ActionParam.PrimitiveType<'string'>;

    readonly sessionEndedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionStartedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly washPressureKpa?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new gameplay session for a player targeting a specific rusty item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startPlayerSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startPlayerSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new gameplay session for a player targeting a specific rusty item.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} playerHandle
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionEndedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStartedAt
 * @param {ActionParam.PrimitiveType<"integer">} [totalScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [washPressureKpa]
 */
export interface startPlayerSession extends ActionDefinition<startPlayerSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startPlayerSession';
    description: 'Initiates a new gameplay session for a player targeting a specific rusty item.';
    displayName: 'Start Player Session';
    modifiedEntities: {
      PlayerSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startPlayerSession.ParamsDefinition;
    rid: 'ri.action.start-player-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-player-session';

    signatures: startPlayerSession.Signatures;
  };
  apiName: 'startPlayerSession';
  type: 'action';
  unsanitizedApiName: 'start-player-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startPlayerSession: startPlayerSession = {
  apiName: 'startPlayerSession',
  type: 'action',
  unsanitizedApiName: 'start-player-session',
  osdkMetadata: $osdkMetadata,
};
