import { createMMKV } from 'react-native-mmkv';

// Create MMKV storage instance
// Initialize immediately - MMKV is synchronous
export const storage = createMMKV({
  id: 'liveevents-storage',
});

// Storage adapter for redux-persist
export const mmkvStorage = {
  setItem: (key: string, value: string) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = storage.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string) => {
    storage.remove(key);
    return Promise.resolve();
  },
};
