import networkReducer, {
  setNetworkState,
  updateNetworkState,
  NetworkState,
} from '../networkSlice';
import { NetInfoState } from '@react-native-community/netinfo';

describe('networkSlice', () => {
  const initialState: NetworkState = {
    isConnected: false,
    isInternetReachable: null,
    type: null,
  };

  it('should return initial state', () => {
    expect(networkReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  describe('setNetworkState', () => {
    it('should set network state correctly', () => {
      const newState: NetworkState = {
        isConnected: true,
        isInternetReachable: true,
        type: 'wifi',
      };

      const action = setNetworkState(newState);
      const state = networkReducer(initialState, action);

      expect(state).toEqual(newState);
    });

    it('should update isConnected to false', () => {
      const currentState: NetworkState = {
        isConnected: true,
        isInternetReachable: true,
        type: 'wifi',
      };

      const newState: NetworkState = {
        isConnected: false,
        isInternetReachable: false,
        type: null,
      };

      const action = setNetworkState(newState);
      const state = networkReducer(currentState, action);

      expect(state.isConnected).toBe(false);
      expect(state.isInternetReachable).toBe(false);
    });

    it('should handle different network types', () => {
      const wifiState: NetworkState = {
        isConnected: true,
        isInternetReachable: true,
        type: 'wifi',
      };

      const action = setNetworkState(wifiState);
      const state = networkReducer(initialState, action);

      expect(state.type).toBe('wifi');

      const cellularState: NetworkState = {
        isConnected: true,
        isInternetReachable: true,
        type: 'cellular',
      };

      const action2 = setNetworkState(cellularState);
      const state2 = networkReducer(state, action2);

      expect(state2.type).toBe('cellular');
    });
  });

  describe('updateNetworkState', () => {
    it('should update state from NetInfoState with all values', () => {
      const netInfoState: NetInfoState = {
        type: 'wifi',
        isConnected: true,
        isInternetReachable: true,
        details: {},
      } as NetInfoState;

      const action = updateNetworkState(netInfoState);
      const state = networkReducer(initialState, action);

      expect(state.isConnected).toBe(true);
      expect(state.isInternetReachable).toBe(true);
      expect(state.type).toBe('wifi');
    });

    it('should handle null values from NetInfoState', () => {
      const netInfoState: NetInfoState = {
        type: null,
        isConnected: null,
        isInternetReachable: null,
        details: {},
      } as NetInfoState;

      const action = updateNetworkState(netInfoState);
      const state = networkReducer(initialState, action);

      expect(state.isConnected).toBe(false); // null becomes false
      expect(state.isInternetReachable).toBe(null);
      expect(state.type).toBe(null);
    });

    it('should handle undefined values from NetInfoState', () => {
      const netInfoState: NetInfoState = {
        type: undefined,
        isConnected: undefined,
        isInternetReachable: undefined,
        details: {},
      } as any;

      const action = updateNetworkState(netInfoState);
      const state = networkReducer(initialState, action);

      expect(state.isConnected).toBe(false); // undefined becomes false
      expect(state.isInternetReachable).toBe(null); // undefined becomes null
      expect(state.type).toBe(null); // undefined becomes null
    });

    it('should handle cellular network type', () => {
      const netInfoState: NetInfoState = {
        type: 'cellular',
        isConnected: true,
        isInternetReachable: true,
        details: {},
      } as NetInfoState;

      const action = updateNetworkState(netInfoState);
      const state = networkReducer(initialState, action);

      expect(state.type).toBe('cellular');
      expect(state.isConnected).toBe(true);
    });

    it('should handle disconnected state', () => {
      const netInfoState: NetInfoState = {
        type: 'none',
        isConnected: false,
        isInternetReachable: false,
        details: {},
      } as NetInfoState;

      const action = updateNetworkState(netInfoState);
      const state = networkReducer(initialState, action);

      expect(state.isConnected).toBe(false);
      expect(state.isInternetReachable).toBe(false);
      expect(state.type).toBe('none');
    });

    it('should maintain immutability', () => {
      const netInfoState: NetInfoState = {
        type: 'wifi',
        isConnected: true,
        isInternetReachable: true,
        details: {},
      } as NetInfoState;

      const action = updateNetworkState(netInfoState);
      const newState = networkReducer(initialState, action);

      expect(newState).not.toBe(initialState);
      expect(initialState.isConnected).toBe(false);
      expect(newState.isConnected).toBe(true);
    });
  });
});
