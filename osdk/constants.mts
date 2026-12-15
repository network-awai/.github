export const REPO_FULL_NAME = "network-awai/.github" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-github-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.awaiorgprofile" as const;
export const ONTOLOGY_API_NAME = "networkAwaiGithub" as const;
export const ONTOLOGY_DISPLAY_NAME = "Awai Network Organization Profile" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the public GitHub organization profile and brand assets of Awai Network." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/awai-org-profile-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrganizationProfile": "entityId",
  "BrandAsset": "entityId",
  "ProfileSection": "entityId",
  "DocumentationPointer": "entityId",
  "RepositoryFile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-profile": {
    "objectType": "OrganizationProfile",
    "primaryKey": "entityId"
  },
  "approve-brand-asset": {
    "objectType": "BrandAsset",
    "primaryKey": "entityId"
  },
  "reorder-section": {
    "objectType": "ProfileSection",
    "primaryKey": "entityId"
  },
  "deactivate-pointer": {
    "objectType": "DocumentationPointer",
    "primaryKey": "entityId"
  },
  "register-repository-file": {
    "objectType": "RepositoryFile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
