/**
 * Mock for @react-native-community/netinfo
 */

export interface NetInfoState {
  type: string;
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
  details: any;
}

const defaultState: NetInfoState = {
  type: 'wifi',
  isConnected: true,
  isInternetReachable: true,
  details: {
    isConnectionExpensive: false,
  },
};

let mockState: NetInfoState = defaultState;

export const setMockNetInfoState = (state: Partial<NetInfoState>) => {
  mockState = { ...defaultState, ...state };
};

export const resetMockNetInfoState = () => {
  mockState = defaultState;
};

export const useNetInfo = (): NetInfoState => {
  return mockState;
};

export const fetch = jest.fn(() => Promise.resolve(mockState));

export const addEventListener = jest.fn(
  (callback: (state: NetInfoState) => void) => {
    // Immediately call callback with current state
    callback(mockState);
    // Return unsubscribe function
    return () => {};
  },
);

export const configure = jest.fn();

export default {
  useNetInfo,
  fetch,
  addEventListener,
  configure,
  setMockNetInfoState,
  resetMockNetInfoState,
};
