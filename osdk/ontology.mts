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
  description: "Common governed interface for network-awai/.github under ADR-2608130100 and ADR-0093.",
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

export const objOrganizationProfile = defineObject({
  apiName: "OrganizationProfile",
  displayName: "Organization Profile",
  pluralDisplayName: "Organization Profiles",
  description: "The public-facing GitHub organization profile page for Awai Network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgHandle: str(),
    displayName: str(),
    websiteUrl: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrandAsset = defineObject({
  apiName: "BrandAsset",
  displayName: "Brand Asset",
  pluralDisplayName: "Brand Assets",
  description: "A visual brand asset stored in the repository for organizational identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetPath: str(),
    assetPurpose: str(),
    fileSizeBytes: int(),
    isApproved: bool(),
    uploadedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProfileSection = defineObject({
  apiName: "ProfileSection",
  displayName: "Profile Section",
  pluralDisplayName: "Profile Sections",
  description: "A logical section within the organization profile README.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionTitle: str(),
    contentSummary: str(),
    displayOrder: int(),
    isVisible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentationPointer = defineObject({
  apiName: "DocumentationPointer",
  displayName: "Documentation Pointer",
  pluralDisplayName: "Documentation Pointers",
  description: "A reference from the profile to external project documentation or contribution guidance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetRepo: str(),
    pointerUrl: str(),
    pointerType: str(),
    isActive: bool(),
    addedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryFile = defineObject({
  apiName: "RepositoryFile",
  displayName: "Repository File",
  pluralDisplayName: "Repository Files",
  description: "A file tracked within the .github repository structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    fileExtension: str(),
    isBinary: bool(),
    lastCommitHash: str(),
    committedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasBrandAsset = defineLink({
  apiName: "hasBrandAsset",
  one: {
    object: objOrganizationProfile,
    metadata: {
      apiName: "brandAssets",
      displayName: "brandAssets",
      pluralDisplayName: "brandAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandAsset,
    metadata: {
      apiName: "parentProfile",
      displayName: "parentProfile",
      pluralDisplayName: "parentProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsSection = defineLink({
  apiName: "containsSection",
  one: {
    object: objOrganizationProfile,
    metadata: {
      apiName: "sections",
      displayName: "sections",
      pluralDisplayName: "sections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProfileSection,
    metadata: {
      apiName: "parentProfile",
      displayName: "parentProfile",
      pluralDisplayName: "parentProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesDocumentation = defineLink({
  apiName: "referencesDocumentation",
  one: {
    object: objOrganizationProfile,
    metadata: {
      apiName: "documentationPointers",
      displayName: "documentationPointers",
      pluralDisplayName: "documentationPointers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentationPointer,
    metadata: {
      apiName: "parentProfile",
      displayName: "parentProfile",
      pluralDisplayName: "parentProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoresFile = defineLink({
  apiName: "storesFile",
  one: {
    object: objBrandAsset,
    metadata: {
      apiName: "sourceFiles",
      displayName: "sourceFiles",
      pluralDisplayName: "sourceFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryFile,
    metadata: {
      apiName: "parentAsset",
      displayName: "parentAsset",
      pluralDisplayName: "parentAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLinksToPointer = defineLink({
  apiName: "linksToPointer",
  one: {
    object: objProfileSection,
    metadata: {
      apiName: "linkedPointers",
      displayName: "linkedPointers",
      pluralDisplayName: "linkedPointers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentationPointer,
    metadata: {
      apiName: "parentSection",
      displayName: "parentSection",
      pluralDisplayName: "parentSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishProfile = defineCreateObjectAction({
  objectType: objOrganizationProfile,
  apiName: "publish-profile",
  displayName: "Publish Profile",
  description: "Sets the organization profile to active and triggers a sync to the GitHub organization overview page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgHandle: reqStr(),
    displayName: reqStr(),
    websiteUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBrandAsset = defineCreateObjectAction({
  objectType: objBrandAsset,
  apiName: "approve-brand-asset",
  displayName: "Approve Brand Asset",
  description: "Marks a brand asset as approved for public display on the organization profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetPath: reqStr(),
    assetPurpose: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReorderSection = defineCreateObjectAction({
  objectType: objProfileSection,
  apiName: "reorder-section",
  displayName: "Reorder Profile Section",
  description: "Updates the display order of a profile section within the organization overview.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionTitle: reqStr(),
    contentSummary: reqStr(),
    displayOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivatePointer = defineCreateObjectAction({
  objectType: objDocumentationPointer,
  apiName: "deactivate-pointer",
  displayName: "Deactivate Documentation Pointer",
  description: "Marks a documentation pointer as inactive so it no longer appears on the public profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetRepo: reqStr(),
    pointerUrl: reqStr(),
    pointerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRepositoryFile = defineCreateObjectAction({
  objectType: objRepositoryFile,
  apiName: "register-repository-file",
  displayName: "Register Repository File",
  description: "Registers a new file from the repository into the ontology for tracking and governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    fileExtension: reqStr(),
    isBinary: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
