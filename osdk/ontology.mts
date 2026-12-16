import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYadoyaProperty = defineObject({
  apiName: "YadoyaProperty",
  displayName: "Yadoya Property",
  pluralDisplayName: "Yadoya Propertys",
  description: "A physical hotel or accommodation facility registered on the Yadoya platform, with ISIC classification and availability metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyName: str(),
    isicCode: str(),
    locationCountry: str(),
    starRating: int(),
    totalRooms: int(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaListing = defineObject({
  apiName: "YadoyaListing",
  displayName: "Yadoya Listing",
  pluralDisplayName: "Yadoya Listings",
  description: "A bookable room-rate combination for a property, representing a specific date range and pricing tier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingCode: str(),
    baseRate: dbl(),
    currencyCode: str(),
    isAvailable: bool(),
    availabilityRefreshedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaBookingSession = defineObject({
  apiName: "YadoyaBookingSession",
  displayName: "Yadoya Booking Session",
  pluralDisplayName: "Yadoya Booking Sessions",
  description: "An ephemeral booking session initiated by either an AI Agent via MCP or a human user through the Web UI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    initiatorType: str(),
    sessionStartedAt: ts(),
    sessionClosedAt: ts(),
    isClosed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaReservation = defineObject({
  apiName: "YadoyaReservation",
  displayName: "Yadoya Reservation",
  pluralDisplayName: "Yadoya Reservations",
  description: "A confirmed hotel reservation resulting from a completed booking session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    confirmationCode: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    guestCount: int(),
    totalAmount: dbl(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaSettlement = defineObject({
  apiName: "YadoyaSettlement",
  displayName: "Yadoya Settlement",
  pluralDisplayName: "Yadoya Settlements",
  description: "A financial settlement record for a confirmed reservation, tracking affiliate commission and payment flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementAmount: dbl(),
    commissionRate: dbl(),
    processedAt: ts(),
    isReconciled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYadoyaTitheRecord = defineObject({
  apiName: "YadoyaTitheRecord",
  displayName: "Yadoya Tithe Record",
  pluralDisplayName: "Yadoya Tithe Records",
  description: "A tithe or tithe-obligation record tracking revenue distribution per business plan phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titheAmount: dbl(),
    phaseNumber: int(),
    reconciledAt: ts(),
    isReconciled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPropertyHasListing = defineLink({
  apiName: "propertyHasListing",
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
      apiName: "propertyRef",
      displayName: "propertyRef",
      pluralDisplayName: "propertyRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingSessionCreatedReservation = defineLink({
  apiName: "bookingSessionCreatedReservation",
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
      apiName: "bookingSession",
      displayName: "bookingSession",
      pluralDisplayName: "bookingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReservationHasSettlement = defineLink({
  apiName: "reservationHasSettlement",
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
      apiName: "reservation",
      displayName: "reservation",
      pluralDisplayName: "reservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementGeneratesTithe = defineLink({
  apiName: "settlementGeneratesTithe",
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
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingBookedInSession = defineLink({
  apiName: "listingBookedInSession",
  one: {
    object: objYadoyaListing,
    metadata: {
      apiName: "bookingSessions",
      displayName: "bookingSessions",
      pluralDisplayName: "bookingSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaBookingSession,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yadoyaHotelBookingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yadoyaHotelBookingGovernedRecords",
      displayName: "yadoyaHotelBookingGovernedRecords",
      pluralDisplayName: "yadoyaHotelBookingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaProperty,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yadoyaHotelBookingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yadoyaHotelBookingDomainItems",
      displayName: "yadoyaHotelBookingDomainItems",
      pluralDisplayName: "yadoyaHotelBookingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYadoyaProperty,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCloseYadoyaBookingSession = defineCreateObjectAction({
  objectType: objYadoyaBookingSession,
  apiName: "close-yadoya-booking-session",
  displayName: "Close Booking Session",
  description: "Closes an active booking session, setting isClosed to true and recording the sessionClosedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    initiatorType: reqStr(),
    sessionStartedAt: reqTs(),
    sessionClosedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmYadoyaReservation = defineCreateObjectAction({
  objectType: objYadoyaReservation,
  apiName: "confirm-yadoya-reservation",
  displayName: "Confirm Reservation",
  description: "Marks a reservation as confirmed by the hotel, setting isConfirmed to true and assigning the confirmationCode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    confirmationCode: reqStr(),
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
  description: "Processes a settlement record by computing the commission amount and setting processedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementAmount: reqDbl(),
    commissionRate: reqDbl(),
    processedAt: reqTs(),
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
  description: "Reconciles a tithe record against the associated settlement, marking it as reconciled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titheAmount: reqDbl(),
    phaseNumber: reqInt(),
    reconciledAt: reqTs(),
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
  description: "Refreshes the availability status of a listing from the external hotel inventory source and updates availabilityRefreshedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingCode: reqStr(),
    baseRate: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
