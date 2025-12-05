import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

export interface NetworkState {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  type: string | null;
}

const initialState: NetworkState = {
  isConnected: false,
  isInternetReachable: null,
  type: null,
};

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setNetworkState: (state, action: PayloadAction<NetworkState>) => {
      state.isConnected = action.payload.isConnected;
      state.isInternetReachable = action.payload.isInternetReachable;
      state.type = action.payload.type;
    },
    updateNetworkState: (state, action: PayloadAction<NetInfoState>) => {
      state.isConnected = action.payload.isConnected ?? false;
      state.isInternetReachable = action.payload.isInternetReachable ?? null;
      state.type = action.payload.type ?? null;
    },
  },
});

export const { setNetworkState, updateNetworkState } = networkSlice.actions;
export default networkSlice.reducer;
