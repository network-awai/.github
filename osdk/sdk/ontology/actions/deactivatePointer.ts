import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivatePointer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedAt: {
      displayName: 'AddedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pointerType: {
      displayName: 'PointerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pointerUrl: {
      displayName: 'PointerUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetRepo: {
      displayName: 'TargetRepo';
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
   * Marks a documentation pointer as inactive so it no longer appears on the public profile.
   */
  export interface Params {
    readonly addedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pointerType: ActionParam.PrimitiveType<'string'>;

    readonly pointerUrl: ActionParam.PrimitiveType<'string'>;

    readonly targetRepo: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a documentation pointer as inactive so it no longer appears on the public profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivatePointer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivatePointer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a documentation pointer as inactive so it no longer appears on the public profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [addedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} pointerType
 * @param {ActionParam.PrimitiveType<"string">} pointerUrl
 * @param {ActionParam.PrimitiveType<"string">} targetRepo
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivatePointer extends ActionDefinition<deactivatePointer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivatePointer';
    description: 'Marks a documentation pointer as inactive so it no longer appears on the public profile.';
    displayName: 'Deactivate Documentation Pointer';
    modifiedEntities: {
      DocumentationPointer: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivatePointer.ParamsDefinition;
    rid: 'ri.action.deactivate-pointer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-pointer';

    signatures: deactivatePointer.Signatures;
  };
  apiName: 'deactivatePointer';
  type: 'action';
  unsanitizedApiName: 'deactivate-pointer';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivatePointer: deactivatePointer = {
  apiName: 'deactivatePointer',
  type: 'action',
  unsanitizedApiName: 'deactivate-pointer',
  osdkMetadata: $osdkMetadata,
};
