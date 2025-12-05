import favoritesReducer, {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  clearFavorites,
} from '../favoritesSlice';
import { createMockEvent } from '../../../__tests__/utils/mockData';
import { Event } from '../../../types/event';

describe('favoritesSlice', () => {
  const mockEvent1 = createMockEvent({ id: 'event-1', name: 'Event 1' });
  const mockEvent2 = createMockEvent({ id: 'event-2', name: 'Event 2' });

  const initialState = {
    favoriteEvents: [],
  };

  beforeEach(() => {
    // Mock storage methods
    jest.clearAllMocks();
  });

  it('should return initial state', () => {
    expect(favoritesReducer(undefined, { type: 'unknown' })).toEqual(
      initialState,
    );
  });

  it('should handle addFavorite', () => {
    const action = addFavorite(mockEvent1);
    const state = favoritesReducer(initialState, action);

    expect(state.favoriteEvents).toHaveLength(1);
    expect(state.favoriteEvents[0]).toEqual(mockEvent1);
  });

  it('should not add duplicate favorite', () => {
    const stateWithFavorite = {
      favoriteEvents: [mockEvent1],
    };

    const action = addFavorite(mockEvent1);
    const state = favoritesReducer(stateWithFavorite, action);

    expect(state.favoriteEvents).toHaveLength(1);
    expect(state.favoriteEvents[0]).toEqual(mockEvent1);
  });

  it('should handle addFavorite with multiple events', () => {
    let state = favoritesReducer(initialState, addFavorite(mockEvent1));
    state = favoritesReducer(state, addFavorite(mockEvent2));

    expect(state.favoriteEvents).toHaveLength(2);
    expect(state.favoriteEvents).toContainEqual(mockEvent1);
    expect(state.favoriteEvents).toContainEqual(mockEvent2);
  });

  it('should handle removeFavorite', () => {
    const stateWithFavorites = {
      favoriteEvents: [mockEvent1, mockEvent2],
    };

    const action = removeFavorite('event-1');
    const state = favoritesReducer(stateWithFavorites, action);

    expect(state.favoriteEvents).toHaveLength(1);
    expect(state.favoriteEvents[0]).toEqual(mockEvent2);
  });

  it('should handle removeFavorite with non-existent id', () => {
    const stateWithFavorites = {
      favoriteEvents: [mockEvent1],
    };

    const action = removeFavorite('non-existent-id');
    const state = favoritesReducer(stateWithFavorites, action);

    expect(state.favoriteEvents).toHaveLength(1);
    expect(state.favoriteEvents[0]).toEqual(mockEvent1);
  });

  it('should handle toggleFavorite - add when not favorite', () => {
    const action = toggleFavorite(mockEvent1);
    const state = favoritesReducer(initialState, action);

    expect(state.favoriteEvents).toHaveLength(1);
    expect(state.favoriteEvents[0]).toEqual(mockEvent1);
  });

  it('should handle toggleFavorite - remove when already favorite', () => {
    const stateWithFavorite = {
      favoriteEvents: [mockEvent1],
    };

    const action = toggleFavorite(mockEvent1);
    const state = favoritesReducer(stateWithFavorite, action);

    expect(state.favoriteEvents).toHaveLength(0);
  });

  it('should handle clearFavorites', () => {
    const stateWithFavorites = {
      favoriteEvents: [mockEvent1, mockEvent2],
    };

    const action = clearFavorites();
    const state = favoritesReducer(stateWithFavorites, action);

    expect(state.favoriteEvents).toHaveLength(0);
  });

  it('should handle clearFavorites with empty array', () => {
    const action = clearFavorites();
    const state = favoritesReducer(initialState, action);

    expect(state.favoriteEvents).toHaveLength(0);
  });

  it('should maintain immutability', () => {
    const stateWithFavorite = {
      favoriteEvents: [mockEvent1],
    };

    const action = addFavorite(mockEvent2);
    const newState = favoritesReducer(stateWithFavorite, action);

    expect(newState).not.toBe(stateWithFavorite);
    expect(newState.favoriteEvents).not.toBe(stateWithFavorite.favoriteEvents);
  });
});
