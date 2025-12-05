import { useEffect } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useAppDispatch, useAppSelector } from '../store';
import { updateNetworkState } from '../store/slices/networkSlice';

/**
 * Hook to monitor network connectivity status
 * Automatically updates Redux store when network state changes
 */
export const useNetwork = () => {
  const dispatch = useAppDispatch();
  const networkState = useAppSelector(state => state.network);

  useEffect(() => {
    // Get initial network state
    NetInfo.fetch().then((state: NetInfoState) => {
      dispatch(updateNetworkState(state));
    });

    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      dispatch(updateNetworkState(state));
    });

    // Cleanup subscription on unmount
    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return {
    isConnected: networkState.isConnected,
    isInternetReachable: networkState.isInternetReachable,
    type: networkState.type,
    isOffline:
      !networkState.isConnected || networkState.isInternetReachable === false,
  };
};
