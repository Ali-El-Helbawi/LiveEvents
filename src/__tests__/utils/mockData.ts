import { Event } from '../../types/event';

/**
 * Create a mock event for testing
 */
export const createMockEvent = (overrides?: Partial<Event>): Event => {
  const defaultEvent: Event = {
    name: 'Test Event',
    type: 'event',
    id: 'test-event-id-1',
    test: false,
    url: 'https://example.com/event',
    locale: 'en-us',
    images: [
      {
        ratio: '16_9',
        url: 'https://example.com/image.jpg',
        width: 1024,
        height: 576,
        fallback: false,
      },
    ],
    sales: {
      public: {
        startDateTime: '2024-01-01T00:00:00Z',
        endDateTime: '2024-12-31T23:59:59Z',
      },
    },
    dates: {
      start: {
        localDate: '2024-06-15',
        localTime: '19:00:00',
        dateTime: '2024-06-15T19:00:00Z',
      },
      status: {
        code: 'onsale',
      },
    },
    classifications: [
      {
        primary: true,
        segment: {
          id: 'KZFzniwnSyZfZ7v7nJ',
          name: 'Music',
        },
        genre: {
          id: 'KnvZfZ7vAeA',
          name: 'Rock',
        },
      },
    ],
    _embedded: {
      venues: [
        {
          name: 'Test Venue',
          type: 'venue',
          id: 'test-venue-id',
          test: false,
          city: {
            name: 'New York',
          },
          state: {
            name: 'New York',
            stateCode: 'NY',
          },
          country: {
            name: 'United States',
            countryCode: 'US',
          },
        },
      ],
    },
    ...overrides,
  };

  return defaultEvent;
};

/**
 * Create multiple mock events
 */
export const createMockEvents = (count: number): Event[] => {
  return Array.from({ length: count }, (_, index) =>
    createMockEvent({
      id: `test-event-id-${index + 1}`,
      name: `Test Event ${index + 1}`,
    }),
  );
};

/**
 * Mock API response structure
 */
export const createMockApiResponse = <T = any>(data: T) => {
  return {
    _embedded: {
      events: Array.isArray(data) ? data : [data],
    },
    _links: {
      self: {
        href: 'https://example.com/api/events',
      },
      next: {
        href: 'https://example.com/api/events?page=1',
      },
    },
    page: {
      size: 20,
      totalElements: Array.isArray(data) ? data.length : 1,
      totalPages: 1,
      number: 0,
    },
  };
};

/**
 * Mock error response
 */
export const createMockErrorResponse = (message: string = 'Test error') => {
  return {
    error: {
      message,
      code: 'TEST_ERROR',
    },
  };
};
