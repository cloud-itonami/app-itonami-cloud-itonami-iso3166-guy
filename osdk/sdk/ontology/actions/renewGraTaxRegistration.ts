import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewGraTaxRegistration {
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingFrequency: {
      displayName: 'FilingFrequency';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxCategory: {
      displayName: 'TaxCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxRegId: {
      displayName: 'TaxRegId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tinNumber: {
      displayName: 'TinNumber';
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
   * Initiates the renewal process for an expiring GRA TIN registration, updating filing frequency and compliance status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingFrequency?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxCategory: ActionParam.PrimitiveType<'string'>;

    readonly taxRegId: ActionParam.PrimitiveType<'string'>;

    readonly tinNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the renewal process for an expiring GRA TIN registration, updating filing frequency and compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewGraTaxRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewGraTaxRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the renewal process for an expiring GRA TIN registration, updating filing frequency and compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filingFrequency]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} taxCategory
 * @param {ActionParam.PrimitiveType<"string">} taxRegId
 * @param {ActionParam.PrimitiveType<"string">} tinNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewGraTaxRegistration extends ActionDefinition<renewGraTaxRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewGraTaxRegistration';
    description: 'Initiates the renewal process for an expiring GRA TIN registration, updating filing frequency and compliance status.';
    displayName: 'Renew GRA Tax Registration';
    modifiedEntities: {
      TaxRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: renewGraTaxRegistration.ParamsDefinition;
    rid: 'ri.action.renew-gra-tax-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-gra-tax-registration';

    signatures: renewGraTaxRegistration.Signatures;
  };
  apiName: 'renewGraTaxRegistration';
  type: 'action';
  unsanitizedApiName: 'renew-gra-tax-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewGraTaxRegistration: renewGraTaxRegistration = {
  apiName: 'renewGraTaxRegistration',
  type: 'action',
  unsanitizedApiName: 'renew-gra-tax-registration',
  osdkMetadata: $osdkMetadata,
};
