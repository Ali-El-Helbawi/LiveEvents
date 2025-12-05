import { NavigationContainerRef } from '@react-navigation/native';

/**
 * Create a mock navigation object for testing screens
 */
export const createMockNavigation = () => {
  return {
    navigate: jest.fn(),
    goBack: jest.fn(),
    reset: jest.fn(),
    setParams: jest.fn(),
    dispatch: jest.fn(),
    isFocused: jest.fn(() => true),
    canGoBack: jest.fn(() => true),
    getParent: jest.fn(),
    getState: jest.fn(),
    setOptions: jest.fn(),
    addListener: jest.fn(() => jest.fn()),
    removeListener: jest.fn(),
    replace: jest.fn(),
    push: jest.fn(),
    pop: jest.fn(),
    popToTop: jest.fn(),
  };
};

/**
 * Create a mock route object for testing screens
 */
export const createMockRoute = <T extends Record<string, any> = {}>(
  params?: T,
) => {
  return {
    key: 'test-route-key',
    name: 'TestScreen',
    params: params || ({} as T),
    path: undefined,
  };
};

/**
 * Create a mock navigation prop for React Navigation screens
 */
export const createMockNavigationProp = <
  ParamList extends Record<string, any> = {},
  RouteName extends keyof ParamList = keyof ParamList,
>() => {
  return {
    navigation: createMockNavigation(),
    route: createMockRoute<ParamList[RouteName]>(),
  };
};

/**
 * Mock navigation ref
 */
export const mockNavigationRef: React.RefObject<NavigationContainerRef<any>> = {
  current: {
    navigate: jest.fn(),
    goBack: jest.fn(),
    reset: jest.fn(),
    dispatch: jest.fn(),
    isReady: jest.fn(() => true),
    getRootState: jest.fn(),
    getCurrentRoute: jest.fn(),
    getParent: jest.fn(),
    setParams: jest.fn(),
  } as any,
};
