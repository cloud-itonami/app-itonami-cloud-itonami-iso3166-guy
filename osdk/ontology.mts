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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-guy under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An already-incorporated business entity (cloud-itonami blueprint fork) seeking to enter the Guyanese public-procurement market as a supplier or contractor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    incorporationJurisdiction: str(),
    incorporationDate: ts(),
    isForeignEntity: bool(),
    primarySectorCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "NPTA Procurement Registration",
  pluralDisplayName: "NPTA Procurement Registrations",
  description: "A registration record filed with the National Procurement and Tender Administration (NPTA) under the Procurement Act 2003, enabling the operator to bid on government tenders.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    registrationStatus: str(),
    registrationDate: ts(),
    expiryDate: ts(),
    vendorCategory: str(),
    isRenewalRequired: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistration = defineObject({
  apiName: "TaxRegistration",
  displayName: "GRA Tax Registration",
  pluralDisplayName: "GRA Tax Registrations",
  description: "A Taxpayer Identification Number (TIN) registration record with the Guyana Revenue Authority (GRA), required for all entities conducting taxable business in Guyana.",
  primaryKeyPropertyApiName: "taxRegId",
  titlePropertyApiName: "taxRegId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRegId: str(),
    tinNumber: str(),
    registrationDate: ts(),
    taxCategory: str(),
    filingFrequency: str(),
    isCompliant: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryObligation = defineObject({
  apiName: "RegulatoryObligation",
  displayName: "Regulatory Obligation",
  pluralDisplayName: "Regulatory Obligations",
  description: "A specific statutory or regulatory obligation imposed on the operator under Guyanese law (Procurement Act 2003, Companies Act 1991, Local Content Act 2021, etc.).",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    statutoryBasis: str(),
    obligationDescription: str(),
    deadline: ts(),
    isFulfilled: bool(),
    severity: str(),
    registrationId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorPhase = defineObject({
  apiName: "ComplianceGovernorPhase",
  displayName: "Compliance Governor Phase",
  pluralDisplayName: "Compliance Governor Phases",
  description: "A phase in the Market-Entry Compliance Governor state machine that guides the operator through sequential registration and compliance steps.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isBlocking: bool(),
    requiresApproval: bool(),
    estimatedDurationDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only audit record capturing a state transition or compliance event in the operator's market-entry journey.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorIdentity: str(),
    payloadHash: str(),
    isVerified: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRegistration = defineLink({
  apiName: "operatorHasTaxRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationCarriesObligation = defineLink({
  apiName: "registrationCarriesObligation",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkGovernorPhaseTracksObligation = defineLink({
  apiName: "governorPhaseTracksObligation",
  one: {
    object: objComplianceGovernorPhase,
    metadata: {
      apiName: "trackedObligations",
      displayName: "trackedObligations",
      pluralDisplayName: "trackedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "governorPhase",
      displayName: "governorPhase",
      pluralDisplayName: "governorPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkPhaseProducesAuditEntry = defineLink({
  apiName: "phaseProducesAuditEntry",
  one: {
    object: objComplianceGovernorPhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorPhase",
      displayName: "governorPhase",
      pluralDisplayName: "governorPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionFileNptaRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "file-npta-registration",
  displayName: "File NPTA Procurement Registration",
  description: "Initiates a new NPTA procurement registration for the operator, validating prerequisite DCRA incorporation and GRA TIN before submission.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    registrationStatus: reqStr(),
    registrationDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorPhase = defineCreateObjectAction({
  objectType: objComplianceGovernorPhase,
  apiName: "advance-governor-phase",
  displayName: "Advance Compliance Governor Phase",
  description: "Transitions the Market-Entry Compliance Governor state machine to the next phase, enforcing blocking dependencies and approval gates.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillRegulatoryObligation = defineCreateObjectAction({
  objectType: objRegulatoryObligation,
  apiName: "fulfill-regulatory-obligation",
  displayName: "Fulfill Regulatory Obligation",
  description: "Marks a regulatory obligation as fulfilled after evidence of compliance has been submitted and verified.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    statutoryBasis: reqStr(),
    obligationDescription: reqStr(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger, computing the payload hash and linking to the triggering governor phase.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewGraTaxRegistration = defineCreateObjectAction({
  objectType: objTaxRegistration,
  apiName: "renew-gra-tax-registration",
  displayName: "Renew GRA Tax Registration",
  description: "Initiates the renewal process for an expiring GRA TIN registration, updating filing frequency and compliance status.",
  status: "active",
  parameterConfiguration: {
    taxRegId: reqStr(),
    tinNumber: reqStr(),
    registrationDate: reqTs(),
    taxCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
