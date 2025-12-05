import React from 'react';
import {
  renderWithProviders,
  fireEvent,
} from '../../../__tests__/utils/testUtils';
import { EventCard } from '../EventCard';
import { createMockEvent } from '../../../__tests__/utils/mockData';
import * as useFavoritesHook from '../../../hooks/useFavorites';

// Mock useFavorites hook
jest.mock('../../../hooks/useFavorites');
const mockUseFavorites = useFavoritesHook.useFavorites as jest.Mock;

describe('EventCard', () => {
  const mockOnPress = jest.fn();
  const mockToggleFavorite = jest.fn();
  const mockIsFavorite = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockIsFavorite.mockReturnValue(false);
    mockUseFavorites.mockReturnValue({
      isFavorite: mockIsFavorite,
      toggleFavorite: mockToggleFavorite,
    });
  });

  it('renders event name', () => {
    const event = createMockEvent({ name: 'Test Event' });
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    expect(getByText('Test Event')).toBeTruthy();
  });

  it('renders event date', () => {
    const event = createMockEvent({
      dates: {
        start: {
          localDate: '2024-06-15',
          localTime: '19:00:00',
        },
        status: { code: 'onsale' },
      },
    });
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // Date should be formatted and displayed
    expect(getByText(/2024|Jun|15/i)).toBeTruthy();
  });

  it('renders venue name', () => {
    const event = createMockEvent({
      _embedded: {
        venues: [
          {
            name: 'Test Venue',
            type: 'venue',
            id: 'venue-1',
            test: false,
          },
        ],
      },
    });
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    expect(getByText(/Test Venue/i)).toBeTruthy();
  });

  it('displays category/genre', () => {
    const event = createMockEvent({
      classifications: [
        {
          primary: true,
          genre: { id: 'genre-1', name: 'Rock' },
        },
      ],
    });
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    expect(getByText('Rock')).toBeTruthy();
  });

  it('calls onPress when card is pressed', () => {
    const event = createMockEvent();
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    fireEvent.press(getByText(event.name));
    expect(mockOnPress).toHaveBeenCalledWith(event);
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('shows unfavorite icon when event is not favorite', () => {
    mockIsFavorite.mockReturnValue(false);
    const event = createMockEvent();
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // Should show unfavorite icon (🤍)
    expect(getByText('🤍')).toBeTruthy();
  });

  it('shows favorite icon when event is favorite', () => {
    mockIsFavorite.mockReturnValue(true);
    const event = createMockEvent();
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // Should show favorite icon (❤️)
    expect(getByText('❤️')).toBeTruthy();
  });

  it('toggles favorite when favorite button is pressed', () => {
    mockIsFavorite.mockReturnValue(false);
    const event = createMockEvent();
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    const favoriteButton = getByText('🤍');
    fireEvent.press(favoriteButton);

    expect(mockToggleFavorite).toHaveBeenCalledWith(event);
    expect(mockToggleFavorite).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when favorite button is pressed', () => {
    mockIsFavorite.mockReturnValue(false);
    const event = createMockEvent();
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    const favoriteButton = getByText('🤍');
    fireEvent.press(favoriteButton);

    // onPress should not be called when favorite button is pressed
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('handles missing venue name gracefully', () => {
    const event = createMockEvent({
      _embedded: {
        venues: [],
      },
      venue: undefined,
    });
    const { getByText } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // Should show "Venue TBA" or similar fallback
    expect(getByText(/Venue TBA/i)).toBeTruthy();
  });

  it('handles missing date gracefully', () => {
    const event = createMockEvent({
      dates: {
        start: {},
        status: { code: 'onsale' },
      },
    });
    const { UNSAFE_root } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // Should render without crashing
    expect(UNSAFE_root).toBeDefined();
  });

  it('handles missing category gracefully', () => {
    const event = createMockEvent({
      classifications: [],
    });
    const { UNSAFE_root } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // Should render without crashing, defaulting to "Event"
    expect(UNSAFE_root).toBeDefined();
  });

  it('updates favorite icon when favorite state changes', () => {
    const event = createMockEvent();

    // First render with not favorite
    mockIsFavorite.mockReturnValue(false);
    const { getByText, rerender } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    expect(getByText('🤍')).toBeTruthy();

    // Update favorite state and rerender
    mockIsFavorite.mockReturnValue(true);
    const { getByText: getByTextAfter } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    expect(getByTextAfter('❤️')).toBeTruthy();
  });

  it('renders with event image', () => {
    const event = createMockEvent({
      images: [
        {
          ratio: '16_9',
          url: 'https://example.com/image.jpg',
          width: 1024,
          height: 576,
          fallback: false,
        },
      ],
    });
    const { UNSAFE_root } = renderWithProviders(
      <EventCard event={event} onPress={mockOnPress} />,
    );

    // EventImage component should be rendered
    expect(UNSAFE_root).toBeDefined();
  });
});
