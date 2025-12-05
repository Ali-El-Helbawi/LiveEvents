import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  toggleFavorite,
  addFavorite,
  removeFavorite,
} from '../store/slices/favoritesSlice';
import { Event } from '../types/event';

export const useFavorites = () => {
  const dispatch = useAppDispatch();
  const favoriteEvents = useAppSelector(
    state => state.favorites.favoriteEvents,
  );

  const isFavorite = useCallback(
    (eventId: string) => {
      return favoriteEvents.some(event => event.id === eventId);
    },
    [favoriteEvents],
  );

  const toggleFavoriteEvent = useCallback(
    (event: Event) => {
      dispatch(toggleFavorite(event));
    },
    [dispatch],
  );

  const addFavoriteEvent = useCallback(
    (event: Event) => {
      dispatch(addFavorite(event));
    },
    [dispatch],
  );

  const removeFavoriteEvent = useCallback(
    (eventId: string) => {
      dispatch(removeFavorite(eventId));
    },
    [dispatch],
  );

  return {
    favoriteEvents,
    favoriteIds: favoriteEvents.map(event => event.id),
    isFavorite,
    toggleFavorite: toggleFavoriteEvent,
    addFavorite: addFavoriteEvent,
    removeFavorite: removeFavoriteEvent,
  };
};
