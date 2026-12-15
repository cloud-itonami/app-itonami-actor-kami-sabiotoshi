import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createRustyItem {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originalPrice: {
      displayName: 'OriginalPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    restoredPrice: {
      displayName: 'RestoredPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rustCoveragePercent: {
      displayName: 'RustCoveragePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new rusty item record in the KAMI catalog with initial rust coverage and pricing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly originalPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly restoredPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly rustCoveragePercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new rusty item record in the KAMI catalog with initial rust coverage and pricing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createRustyItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createRustyItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new rusty item record in the KAMI catalog with initial rust coverage and pricing.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"double">} [originalPrice]
 * @param {ActionParam.PrimitiveType<"double">} [restoredPrice]
 * @param {ActionParam.PrimitiveType<"double">} rustCoveragePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createRustyItem extends ActionDefinition<createRustyItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createRustyItem';
    description: 'Creates a new rusty item record in the KAMI catalog with initial rust coverage and pricing.';
    displayName: 'Create Rusty Item';
    modifiedEntities: {
      RustyItem: {
        created: true;
        modified: false;
      };
    };
    parameters: createRustyItem.ParamsDefinition;
    rid: 'ri.action.create-rusty-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-rusty-item';

    signatures: createRustyItem.Signatures;
  };
  apiName: 'createRustyItem';
  type: 'action';
  unsanitizedApiName: 'create-rusty-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const createRustyItem: createRustyItem = {
  apiName: 'createRustyItem',
  type: 'action',
  unsanitizedApiName: 'create-rusty-item',
  osdkMetadata: $osdkMetadata,
};
