import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { YadoyaProperty } from './YadoyaProperty.js';
import type { YadoyaReservation } from './YadoyaReservation.js';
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

export namespace YadoyaListing {
  export type PropertyKeys =
    | 'availableNights'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAvailable'
    | 'lastPriceUpdate'
    | 'nightlyRate'
    | 'roomType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentProperty: $SingleLinkAccessor<YadoyaProperty>;
    readonly reservations: YadoyaReservation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvailableNights'
     */
    readonly availableNights: $PropType['integer'] | undefined;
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
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAvailable'
     */
    readonly isAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPriceUpdate'
     */
    readonly lastPriceUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NightlyRate'
     */
    readonly nightlyRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoomType'
     */
    readonly roomType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<YadoyaListing, YadoyaListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YadoyaListing.Props = keyof YadoyaListing.Props,
  > = $Osdk.Instance<YadoyaListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YadoyaListing.Props = keyof YadoyaListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface YadoyaListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'YadoyaListing';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: YadoyaListing.ObjectSet;
    props: YadoyaListing.Props;
    linksType: YadoyaListing.Links;
    strictProps: YadoyaListing.StrictProps;
    requiredProps: 'entityId';
    apiName: 'YadoyaListing';
    description: 'A search listing entry representing an individual room or rate plan available under a property, per listing.ts.';
    displayName: 'Yadoya Listing';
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
      parentProperty: $ObjectMetadata.Link<YadoyaProperty, false>;
      reservations: $ObjectMetadata.Link<YadoyaReservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvailableNights'
       */
      availableNights: $PropertyDef<'integer', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAvailable'
       */
      isAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPriceUpdate'
       */
      lastPriceUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NightlyRate'
       */
      nightlyRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoomType'
       */
      roomType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.YadoyaListing';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const YadoyaListing = {
  type: 'object',
  apiName: 'YadoyaListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.YadoyaListing',
  },
} satisfies YadoyaListing & { internalDoNotUseMetadata: { rid: string } } as YadoyaListing;
