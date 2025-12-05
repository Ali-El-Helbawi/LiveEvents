export const ROUTES = {
  // Tab Routes
  SEARCH: 'Search',
  EVENTS_TAB: 'EventsTab', // Tab that contains the Events stack
  EVENTS_LIST: 'EventsList', // Screen inside the stack
  FAVORITES: 'Favorites',
  SETTINGS: 'Settings',

  // Stack Routes
  EVENT_DETAILS: 'EventDetails',
  MAIN_TABS: 'MainTabs',
} as const;

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES];
