import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { TabParamList } from '../types/navigation';
import { ROUTES } from '../store/routes';
import { SearchScreen, FavoritesScreen, SettingsScreen } from '../screens';
import { StackNavigator } from './StackNavigator';
import { useUnistyles } from 'react-native-unistyles';

const Tab = createBottomTabNavigator<TabParamList>();

// Styles for TabIcon
const iconStyles = StyleSheet.create({
  icon: {
    textAlign: 'center',
  },
});

// Create a map to store press triggers for each tab
const tabPressTriggers = new Map<string, { trigger: () => void }>();

// Animated icon component for tabs
const TabIcon: React.FC<{
  icon: string;
  color: string;
  size: number;
  focused: boolean;
  tabKey: string;
}> = ({ icon, color, size, focused, tabKey }) => {
  const scale = useSharedValue(1);
  const [pressCount, setPressCount] = useState(0);

  // Register trigger function
  useEffect(() => {
    const trigger = () => {
      setPressCount(prev => prev + 1);
    };
    tabPressTriggers.set(tabKey, { trigger });
    return () => {
      tabPressTriggers.delete(tabKey);
    };
  }, [tabKey]);

  // Animate on focus change - simple scale
  useEffect(() => {
    scale.value = withSpring(focused ? 1.15 : 1, {
      damping: 18,
      stiffness: 200,
      mass: 0.8,
    });
  }, [focused, scale]);

  // Animate on every press - subtle bounce
  useEffect(() => {
    if (pressCount > 0) {
      scale.value = withSequence(
        withSpring(0.9, { damping: 15, stiffness: 300, mass: 0.6 }),
        withSpring(focused ? 1.15 : 1, {
          damping: 18,
          stiffness: 200,
          mass: 0.8,
        }),
      );
    }
  }, [pressCount, focused, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <Animated.Text
      style={[iconStyles.icon, { color, fontSize: size }, animatedStyle]}
    >
      {icon}
    </Animated.Text>
  );
};

// Animated tab button wrapper that intercepts presses
const AnimatedTabButton: React.FC<any> = ({
  children,
  onPress,
  tabKey,
  ...props
}) => {
  const handlePress = (e?: any) => {
    // Trigger icon animation
    if (tabKey && tabPressTriggers.has(tabKey)) {
      tabPressTriggers.get(tabKey)?.trigger();
    }

    // Call original onPress if it exists
    if (onPress) {
      onPress(e);
    }
  };

  return (
    <Pressable onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
};

export const TabNavigator: React.FC = () => {
  const { theme } = useUnistyles();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          paddingBottom: 12,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: theme.typography.bodyBold.fontWeight,
          paddingBottom: 4,
          marginTop: 8,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name={ROUTES.SEARCH}
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon
              icon="🔍"
              color={color}
              size={size}
              focused={focused}
              tabKey={ROUTES.SEARCH}
            />
          ),
          tabBarButton: props => (
            <AnimatedTabButton {...props} tabKey={ROUTES.SEARCH} />
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.EVENTS_TAB}
        component={StackNavigator}
        options={{
          tabBarLabel: 'Events',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon
              icon="📅"
              color={color}
              size={size}
              focused={focused}
              tabKey={ROUTES.EVENTS_TAB}
            />
          ),
          tabBarButton: props => (
            <AnimatedTabButton {...props} tabKey={ROUTES.EVENTS_TAB} />
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.FAVORITES}
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Favorites',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon
              icon="❤️"
              color={color}
              size={size}
              focused={focused}
              tabKey={ROUTES.FAVORITES}
            />
          ),
          tabBarButton: props => (
            <AnimatedTabButton {...props} tabKey={ROUTES.FAVORITES} />
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.SETTINGS}
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon
              icon="⚙️"
              color={color}
              size={size}
              focused={focused}
              tabKey={ROUTES.SETTINGS}
            />
          ),
          tabBarButton: props => (
            <AnimatedTabButton {...props} tabKey={ROUTES.SETTINGS} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
