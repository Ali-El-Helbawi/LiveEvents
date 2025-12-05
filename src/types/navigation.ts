import { NavigatorScreenParams } from '@react-navigation/native';
import { Event } from './event';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  EventDetails: {
    event: Event;
  };
};

export type TabParamList = {
  Search: undefined;
  EventsTab: NavigatorScreenParams<StackParamList>; // Tab contains the stack
  Favorites: undefined;
  Settings: undefined;
};

export type StackParamList = {
  EventsList: {
    searchQuery?: string;
    city?: string;
  };
  EventDetails: {
    event: Event;
  };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
