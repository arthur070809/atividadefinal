import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateEventData {
  event_insert: Event_Key;
}

export interface CreateEventVariables {
  title: string;
  eventDate: TimestampString;
  location: string;
}

export interface Event_Key {
  id: UUIDString;
  __typename?: 'Event_Key';
}

export interface GetGuestDetailsData {
  guest?: {
    name: string;
    email: string;
    confirmedAt: TimestampString;
    dietaryRestrictions?: string | null;
    event: {
      title: string;
    };
    rsvpStatus: {
      statusName: string;
    };
  };
}

export interface GetGuestDetailsVariables {
  id: UUIDString;
}

export interface GuestCompanion_Key {
  id: UUIDString;
  __typename?: 'GuestCompanion_Key';
}

export interface Guest_Key {
  id: UUIDString;
  __typename?: 'Guest_Key';
}

export interface ListEventsData {
  events: ({
    title: string;
    eventDate: TimestampString;
    location: string;
    maxCapacity?: number | null;
  })[];
}

export interface RSVPStatus_Key {
  id: UUIDString;
  __typename?: 'RSVPStatus_Key';
}

export interface RegisterGuestData {
  guest_insert: Guest_Key;
}

export interface RegisterGuestVariables {
  name: string;
  email: string;
  eventId: UUIDString;
  rsvpStatusId: UUIDString;
}

interface CreateEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  operationName: string;
}
export const createEventRef: CreateEventRef;

export function createEvent(vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;
export function createEvent(dc: DataConnect, vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface RegisterGuestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RegisterGuestVariables): MutationRef<RegisterGuestData, RegisterGuestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RegisterGuestVariables): MutationRef<RegisterGuestData, RegisterGuestVariables>;
  operationName: string;
}
export const registerGuestRef: RegisterGuestRef;

export function registerGuest(vars: RegisterGuestVariables): MutationPromise<RegisterGuestData, RegisterGuestVariables>;
export function registerGuest(dc: DataConnect, vars: RegisterGuestVariables): MutationPromise<RegisterGuestData, RegisterGuestVariables>;

interface ListEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEventsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListEventsData, undefined>;
  operationName: string;
}
export const listEventsRef: ListEventsRef;

export function listEvents(options?: ExecuteQueryOptions): QueryPromise<ListEventsData, undefined>;
export function listEvents(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListEventsData, undefined>;

interface GetGuestDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetGuestDetailsVariables): QueryRef<GetGuestDetailsData, GetGuestDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetGuestDetailsVariables): QueryRef<GetGuestDetailsData, GetGuestDetailsVariables>;
  operationName: string;
}
export const getGuestDetailsRef: GetGuestDetailsRef;

export function getGuestDetails(vars: GetGuestDetailsVariables, options?: ExecuteQueryOptions): QueryPromise<GetGuestDetailsData, GetGuestDetailsVariables>;
export function getGuestDetails(dc: DataConnect, vars: GetGuestDetailsVariables, options?: ExecuteQueryOptions): QueryPromise<GetGuestDetailsData, GetGuestDetailsVariables>;

