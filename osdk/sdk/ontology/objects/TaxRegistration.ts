import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TaxRegistration {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filingFrequency'
    | 'governanceStatus'
    | 'isCompliant'
    | 'registrationDate'
    | 'taxCategory'
    | 'taxRegId'
    | 'tinNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatorEntity: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingFrequency'
     */
    readonly filingFrequency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxCategory'
     */
    readonly taxCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxRegId'
     */
    readonly taxRegId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TinNumber'
     */
    readonly tinNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxRegistration, TaxRegistration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxRegistration.Props = keyof TaxRegistration.Props,
  > = $Osdk.Instance<TaxRegistration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxRegistration.Props = keyof TaxRegistration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxRegistration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxRegistration';
  primaryKeyApiName: 'taxRegId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxRegistration.ObjectSet;
    props: TaxRegistration.Props;
    linksType: TaxRegistration.Links;
    strictProps: TaxRegistration.StrictProps;
    requiredProps: 'taxRegId';
    apiName: 'TaxRegistration';
    description: 'A Taxpayer Identification Number (TIN) registration record with the Guyana Revenue Authority (GRA), required for all entities conducting taxable business in Guyana.';
    displayName: 'GRA Tax Registration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operatorEntity: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taxRegId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingFrequency'
       */
      filingFrequency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxCategory'
       */
      taxCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxRegId'
       */
      taxRegId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TinNumber'
       */
      tinNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaxRegistration';
    status: 'ACTIVE';
    titleProperty: 'taxRegId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxRegistration = {
  type: 'object',
  apiName: 'TaxRegistration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taxRegId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxRegistration',
  },
} satisfies TaxRegistration & { internalDoNotUseMetadata: { rid: string } } as TaxRegistration;
