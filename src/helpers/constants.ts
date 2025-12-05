import { API_KEY } from '../config/api';

// Ticketmaster Discovery API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://app.ticketmaster.com/discovery/v2',
  ENDPOINTS: {
    EVENTS: '/events',
  },
  API_KEY,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 200,
} as const;

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 0,
  DEFAULT_SIZE: 20,
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR:
    'No internet connection. Please check your network and try again.',
  API_ERROR: 'Failed to fetch events. Please try again.',
  NO_EVENTS: 'No events found. Try a different search.',
  INVALID_SEARCH: 'Please enter a city or keyword to search.',
  LOADING_ERROR: 'Error loading data. Please try again.',
} as const;

// Storage keys
export const STORAGE_KEYS = {
  FAVORITES: 'favorites',
  SEARCH_HISTORY: 'searchHistory',
  THEME_MODE: 'themeMode',
} as const;
