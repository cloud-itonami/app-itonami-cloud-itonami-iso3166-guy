export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-guy" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.guyanamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Guy" as const;
export const ONTOLOGY_DISPLAY_NAME = "Guyana Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Guyana's NPTA procurement registration, DCRA company incorporation, GRA tax registration, and Local Content Act oblig" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/guyana-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementRegistration": "registrationId",
  "TaxRegistration": "taxRegId",
  "RegulatoryObligation": "obligationId",
  "ComplianceGovernorPhase": "phaseId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "file-npta-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "registrationId"
  },
  "advance-governor-phase": {
    "objectType": "ComplianceGovernorPhase",
    "primaryKey": "phaseId"
  },
  "fulfill-regulatory-obligation": {
    "objectType": "RegulatoryObligation",
    "primaryKey": "obligationId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "renew-gra-tax-registration": {
    "objectType": "TaxRegistration",
    "primaryKey": "taxRegId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
