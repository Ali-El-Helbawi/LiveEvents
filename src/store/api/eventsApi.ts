import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import NetInfo from '@react-native-community/netinfo';
import { API_CONFIG } from '../../helpers/constants';
import { TicketmasterApiResponse, SearchEventsParams } from '../../types/api';
import { Event } from '../../types/event';

// Transform Ticketmaster API response to our Event format
const transformEvent = (event: Event): Event => {
  // Extract venue from _embedded if available
  if (event._embedded?.venues && event._embedded.venues.length > 0) {
    event.venue = event._embedded.venues[0];
  }
  return event;
};

// Custom base query with network check
const baseQueryWithNetworkCheck: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Check network connectivity before making request
  const netInfo = await NetInfo.fetch();

  if (!netInfo.isConnected || netInfo.isInternetReachable === false) {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: 'NETWORK_ERROR',
        data: { message: 'No internet connection' },
      } as FetchBaseQueryError,
    };
  }

  // Proceed with normal fetch
  return fetchBaseQuery({
    baseUrl: API_CONFIG.BASE_URL,
  })(args, api, extraOptions);
};

export const eventsApi = createApi({
  reducerPath: 'eventsApi',
  baseQuery: baseQueryWithNetworkCheck,
  tagTypes: ['Events'],
  endpoints: builder => ({
    searchEvents: builder.query<
      {
        events: Event[];
        totalPages: number;
        currentPage: number;
        totalElements: number;
      },
      SearchEventsParams
    >({
      query: params => {
        const {
          apikey,
          city,
          keyword,
          page = 0,
          size = API_CONFIG.DEFAULT_PAGE_SIZE,
        } = params;

        const queryParams: Record<string, string> = {
          apikey,
          size: size.toString(),
          page: page.toString(),
        };

        if (city) {
          queryParams.city = city;
        }

        if (keyword) {
          queryParams.keyword = keyword;
        }

        return {
          url: API_CONFIG.ENDPOINTS.EVENTS,
          params: queryParams,
        };
      },
      transformResponse: (response: TicketmasterApiResponse) => {
        // Handle case where response might be empty or malformed
        if (!response || !response._embedded) {
          if (__DEV__) {
            console.log('⚠️ API Response empty or malformed:', {
              hasResponse: !!response,
              hasEmbedded: !!response?._embedded,
            });
          }
          return {
            events: [],
            totalPages: 0,
            currentPage: 0,
            totalElements: 0,
          };
        }

        const events = (response._embedded.events || []).map(transformEvent);
        const transformed = {
          events,
          totalPages: response.page?.totalPages || 0,
          currentPage: response.page?.number || 0,
          totalElements: response.page?.totalElements || 0,
        };

        return transformed;
      },
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        // Serialize query args to create unique cache keys (excluding page and apikey)
        const { apikey, page, ...rest } = queryArgs;
        const cacheKey = `${endpointName}(${JSON.stringify(rest)})`;
        return cacheKey;
      },
      merge: (currentCache, newItems, { arg }) => {
        // Merge paginated results - append new events to existing ones
        if (arg.page === 0 || !currentCache) {
          return newItems;
        }

        // Check if we're trying to merge the same page (shouldn't happen, but safety check)
        if (currentCache.currentPage === newItems.currentPage) {
          return currentCache;
        }

        return {
          ...newItems,
          events: [...currentCache.events, ...newItems.events],
        };
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        // Force refetch if search params changed (not just page)
        if (!previousArg) return true;
        return (
          currentArg?.city !== previousArg?.city ||
          currentArg?.keyword !== previousArg?.keyword
        );
      },
    }),
  }),
});

export const { useSearchEventsQuery, useLazySearchEventsQuery } = eventsApi;
