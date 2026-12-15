export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yadoya" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yadoya-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yadoyahotelbooking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYadoya" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yadoya Hotel Booking Ontology" as const;
export const ONTOLOGY_SUMMARY = "Autonomous hotel search and reservation platform ontology covering property listings, guest reservations, settlement flows, and AI-agent booking tithe tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yadoya-hotel-booking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YadoyaProperty": "entityId",
  "YadoyaReservation": "entityId",
  "YadoyaSettlement": "entityId",
  "YadoyaTitheRecord": "entityId",
  "YadoyaListing": "entityId",
  "YadoyaBookingSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-yadoya-reservation": {
    "objectType": "YadoyaReservation",
    "primaryKey": "entityId"
  },
  "process-yadoya-settlement": {
    "objectType": "YadoyaSettlement",
    "primaryKey": "entityId"
  },
  "reconcile-yadoya-tithe": {
    "objectType": "YadoyaTitheRecord",
    "primaryKey": "entityId"
  },
  "refresh-yadoya-listing-availability": {
    "objectType": "YadoyaListing",
    "primaryKey": "entityId"
  },
  "close-yadoya-booking-session": {
    "objectType": "YadoyaBookingSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
