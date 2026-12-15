import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRepositoryFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committedAt: {
      displayName: 'CommittedAt';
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
    fileExtension: {
      displayName: 'FileExtension';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filePath: {
      displayName: 'FilePath';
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
    isBinary: {
      displayName: 'IsBinary';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCommitHash: {
      displayName: 'LastCommitHash';
      multiplicity: false;
      nullable: true;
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
   * Registers a new file from the repository into the ontology for tracking and governance.
   */
  export interface Params {
    readonly committedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileExtension: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBinary: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCommitHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new file from the repository into the ontology for tracking and governance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRepositoryFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRepositoryFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new file from the repository into the ontology for tracking and governance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [committedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fileExtension
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBinary
 * @param {ActionParam.PrimitiveType<"string">} [lastCommitHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRepositoryFile extends ActionDefinition<registerRepositoryFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRepositoryFile';
    description: 'Registers a new file from the repository into the ontology for tracking and governance.';
    displayName: 'Register Repository File';
    modifiedEntities: {
      RepositoryFile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRepositoryFile.ParamsDefinition;
    rid: 'ri.action.register-repository-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-repository-file';

    signatures: registerRepositoryFile.Signatures;
  };
  apiName: 'registerRepositoryFile';
  type: 'action';
  unsanitizedApiName: 'register-repository-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRepositoryFile: registerRepositoryFile = {
  apiName: 'registerRepositoryFile',
  type: 'action',
  unsanitizedApiName: 'register-repository-file',
  osdkMetadata: $osdkMetadata,
};
