export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tha" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.thamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tha" as const;
export const ONTOLOGY_DISPLAY_NAME = "Thailand Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Thailand's public-sector market-entry and procurement compliance domain, covering statutory obligations, cultural catalog entries, market-entry phases, and governance oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tha-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryObligation": "entityId",
  "CulturalCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "MarketEntryRegistry": "entityId",
  "GovernanceDirective": "entityId",
  "ComplianceAuditLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "ComplianceAuditLedger",
    "primaryKey": "entityId"
  },
  "register-cultural-catalog-entry": {
    "objectType": "CulturalCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
