import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StackParamList } from '../types/navigation';
import { ROUTES } from '../store/routes';
import { EventsListScreen, EventDetailsScreen } from '../screens';
import { ThemeToggle } from '../components';
import { useUnistyles } from 'react-native-unistyles';

const Stack = createNativeStackNavigator<StackParamList>();

export const StackNavigator: React.FC = () => {
  const { theme } = useUnistyles();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: (theme as any).colors.background,
        },
        headerTintColor: (theme as any).colors.text,
        headerTitleStyle: {
          fontSize: (theme as any).typography.h3.fontSize,
          fontWeight: '600',
          color: (theme as any).colors.text,
        },
        headerRight: () => <ThemeToggle />,
        // Smooth transition animations
        animation: 'slide_from_right',
        animationDuration: 300,
      }}
    >
      <Stack.Screen
        name={ROUTES.EVENTS_LIST}
        component={EventsListScreen}
        options={{ title: 'Events' }}
      />
      <Stack.Screen
        name={ROUTES.EVENT_DETAILS}
        component={EventDetailsScreen}
        options={{
          title: 'Event Details',
          // Enhanced animation for detail screen
          animation: 'slide_from_right',
          animationDuration: 300,
        }}
      />
    </Stack.Navigator>
  );
};
