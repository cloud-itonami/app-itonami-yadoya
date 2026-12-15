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
  description: "Common governed interface for cloud-itonami/app-itonami-yadoya under ADR-2608130100 and ADR-0093.",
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

export const objYadoyaProperty = defineObject({
  apiName: "YadoyaProperty",
  displayName: "Yadoya Property",
  pluralDisplayName: "Yadoya Propertys",
  description: "A hotel or accommodation facility listed on the Yadoya platform, classified under ISIC Rev.5 5540.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyName: str(),
    locationCode: str(),
    starRating: int(),
    isAcceptingReservations: bool(),
    lastInventorySync: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaReservation = defineObject({
  apiName: "YadoyaReservation",
  displayName: "Yadoya Reservation",
  pluralDisplayName: "Yadoya Reservations",
  description: "A booking record for a specific stay at a Yadoya-listed property, initiated by either a human user or an AI agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guestName: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    totalAmount: dbl(),
    initiatorType: str(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaSettlement = defineObject({
  apiName: "YadoyaSettlement",
  displayName: "Yadoya Settlement",
  pluralDisplayName: "Yadoya Settlements",
  description: "A financial settlement record tied to a reservation, tracking affiliate commission and payment flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commissionRate: dbl(),
    settlementAmount: dbl(),
    settlementStatus: str(),
    processedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaTitheRecord = defineObject({
  apiName: "YadoyaTitheRecord",
  displayName: "Yadoya Tithe Record",
  pluralDisplayName: "Yadoya Tithe Records",
  description: "A tithe tracking entry recording platform revenue attribution per booking cycle, per the tithe.ts domain module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titheAmount: dbl(),
    tithePeriod: str(),
    isReconciled: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaListing = defineObject({
  apiName: "YadoyaListing",
  displayName: "Yadoya Listing",
  pluralDisplayName: "Yadoya Listings",
  description: "A search listing entry representing an individual room or rate plan available under a property, per listing.ts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roomType: str(),
    nightlyRate: dbl(),
    availableNights: int(),
    isAvailable: bool(),
    lastPriceUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaBookingSession = defineObject({
  apiName: "YadoyaBookingSession",
  displayName: "Yadoya Booking Session",
  pluralDisplayName: "Yadoya Booking Sessions",
  description: "A session record tracking an active booking flow, whether initiated via MCP protocol by an AI agent or via the web UI by a human.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionOrigin: str(),
    languageCode: str(),
    startedAt: ts(),
    isAbandoned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPropertyHasListings = defineLink({
  apiName: "propertyHasListings",
  one: {
    object: objYadoyaProperty,
    metadata: {
      apiName: "listings",
      displayName: "listings",
      pluralDisplayName: "listings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaListing,
    metadata: {
      apiName: "parentProperty",
      displayName: "parentProperty",
      pluralDisplayName: "parentProperty",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingBookedAsReservation = defineLink({
  apiName: "listingBookedAsReservation",
  one: {
    object: objYadoyaListing,
    metadata: {
      apiName: "reservations",
      displayName: "reservations",
      pluralDisplayName: "reservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaReservation,
    metadata: {
      apiName: "sourceListing",
      displayName: "sourceListing",
      pluralDisplayName: "sourceListing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReservationSettledBy = defineLink({
  apiName: "reservationSettledBy",
  one: {
    object: objYadoyaReservation,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaSettlement,
    metadata: {
      apiName: "settledReservation",
      displayName: "settledReservation",
      pluralDisplayName: "settledReservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementContributesToTithe = defineLink({
  apiName: "settlementContributesToTithe",
  one: {
    object: objYadoyaSettlement,
    metadata: {
      apiName: "titheRecords",
      displayName: "titheRecords",
      pluralDisplayName: "titheRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaTitheRecord,
    metadata: {
      apiName: "contributingSettlement",
      displayName: "contributingSettlement",
      pluralDisplayName: "contributingSettlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionProducedReservation = defineLink({
  apiName: "sessionProducedReservation",
  one: {
    object: objYadoyaBookingSession,
    metadata: {
      apiName: "reservations",
      displayName: "reservations",
      pluralDisplayName: "reservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaReservation,
    metadata: {
      apiName: "originSession",
      displayName: "originSession",
      pluralDisplayName: "originSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionConfirmYadoyaReservation = defineCreateObjectAction({
  objectType: objYadoyaReservation,
  apiName: "confirm-yadoya-reservation",
  displayName: "Confirm Reservation",
  description: "Marks a reservation as confirmed, triggering downstream settlement processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guestName: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessYadoyaSettlement = defineCreateObjectAction({
  objectType: objYadoyaSettlement,
  apiName: "process-yadoya-settlement",
  displayName: "Process Settlement",
  description: "Transitions a settlement from pending to processed status and records the processedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commissionRate: reqDbl(),
    settlementAmount: reqDbl(),
    settlementStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileYadoyaTithe = defineCreateObjectAction({
  objectType: objYadoyaTitheRecord,
  apiName: "reconcile-yadoya-tithe",
  displayName: "Reconcile Tithe",
  description: "Marks a tithe record as reconciled against platform revenue for the given billing period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titheAmount: reqDbl(),
    tithePeriod: reqStr(),
    isReconciled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshYadoyaListingAvailability = defineCreateObjectAction({
  objectType: objYadoyaListing,
  apiName: "refresh-yadoya-listing-availability",
  displayName: "Refresh Listing Availability",
  description: "Updates availableNights and isAvailable for a listing based on current inventory sync.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roomType: reqStr(),
    nightlyRate: reqDbl(),
    availableNights: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseYadoyaBookingSession = defineCreateObjectAction({
  objectType: objYadoyaBookingSession,
  apiName: "close-yadoya-booking-session",
  displayName: "Close Booking Session",
  description: "Closes an active booking session, marking it as abandoned if no reservation was produced.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionOrigin: reqStr(),
    languageCode: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
