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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tha under ADR-2608130100 and ADR-0093.",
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

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal or regulatory obligation under Thai public-sector procurement law, sourced from statute.facts and cited to a verified source URL.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    obligationText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCulturalCatalogEntry = defineObject({
  apiName: "CulturalCatalogEntry",
  displayName: "Cultural Catalog Entry",
  pluralDisplayName: "Cultural Catalog Entrys",
  description: "A single entry in the country-level regional-culture catalog for Thailand, covering national dishes, protected products, beverages, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    category: str(),
    nameTh: str(),
    nameEn: str(),
    summary: str(),
    sourceUrl: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry process for a supplier or product seeking access to Thai public-sector procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistry = defineObject({
  apiName: "MarketEntryRegistry",
  displayName: "Market-Entry Registry",
  pluralDisplayName: "Market-Entry Registrys",
  description: "A registry record tracking a supplier's or product's status within the Thai public-sector market-entry process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    registrationDate: ts(),
    currentPhase: str(),
    complianceStatus: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A directive issued by the market-entry compliance governor to enforce rules, resolve conflicts, or escalate a compliance matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    rationale: str(),
    issuedAt: ts(),
    isActive: bool(),
    reviewDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditLedger = defineObject({
  apiName: "ComplianceAuditLedger",
  displayName: "Compliance Audit Ledger",
  pluralDisplayName: "Compliance Audit Ledgers",
  description: "An immutable audit record capturing a compliance event, decision, or state transition within the market-entry process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatutoryObligationAppliesToPhase = defineLink({
  apiName: "statutoryObligationAppliesToPhase",
  one: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "applicablePhases",
      displayName: "applicablePhases",
      pluralDisplayName: "applicablePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingObligations",
      displayName: "governingObligations",
      pluralDisplayName: "governingObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseTracksRegistry = defineLink({
  apiName: "marketEntryPhaseTracksRegistry",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registeredEntities",
      displayName: "registeredEntities",
      pluralDisplayName: "registeredEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "currentPhaseRef2",
      displayName: "currentPhaseRef2",
      pluralDisplayName: "currentPhaseRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDirectiveOverseesRegistry = defineLink({
  apiName: "governanceDirectiveOverseesRegistry",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "overseenRegistries",
      displayName: "overseenRegistries",
      pluralDisplayName: "overseenRegistries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "activeDirectives",
      displayName: "activeDirectives",
      pluralDisplayName: "activeDirectives",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceAuditLedgerRecordsPhase = defineLink({
  apiName: "complianceAuditLedgerRecordsPhase",
  one: {
    object: objComplianceAuditLedger,
    metadata: {
      apiName: "auditedPhases",
      displayName: "auditedPhases",
      pluralDisplayName: "auditedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCulturalCatalogEntryInformsPreference = defineLink({
  apiName: "culturalCatalogEntryInformsPreference",
  one: {
    object: objCulturalCatalogEntry,
    metadata: {
      apiName: "linkedRegistries",
      displayName: "linkedRegistries",
      pluralDisplayName: "linkedRegistries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "culturalEntries",
      displayName: "culturalEntries",
      pluralDisplayName: "culturalEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStatutoryObligation = defineCreateObjectAction({
  objectType: objStatutoryObligation,
  apiName: "verify-statutory-obligation",
  displayName: "Verify Statutory Obligation",
  description: "Marks a statutory obligation as verified after confirming its content against the cited source URL.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteCode: reqStr(),
    obligationText: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a registered entity to the next phase in the market-entry sequence, recording the transition in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    registrationDate: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Creates a new governance directive targeting a specific market-entry registry record for enforcement or escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    rationale: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objComplianceAuditLedger,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification and computing its integrity hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCulturalCatalogEntry = defineCreateObjectAction({
  objectType: objCulturalCatalogEntry,
  apiName: "register-cultural-catalog-entry",
  displayName: "Register Cultural Catalog Entry",
  description: "Adds a new cultural catalog entry for Thailand, requiring a verified source URL and retrieved-at timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    category: reqStr(),
    nameTh: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
