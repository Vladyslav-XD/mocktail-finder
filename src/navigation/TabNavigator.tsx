import React, { useRef } from 'react';
import { Animated, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StackNavigator } from './StackNavigator';
import { FavouritesScreen } from '../screens/FavouritesScreen';
import { RandomScreen } from '../screens/RandomScreen';
import { AddRecipeScreen } from '../screens/AddRecipeScreen';
import { MyBarScreen } from '../screens/MyBarScreen';
import { GlassIcon } from '../components/icons/barIcons';
import { CoachTarget } from '../onboarding/OnboardingContext';
import { SCREENS } from '../constants/screens';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { HomeIcon, HeartIcon, AddRecipeIcon } from '../components/icons';
import { sizes, spacing, spring, type } from '../theme';

const Tab = createBottomTabNavigator();

const TabBarButton = (props: any) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = (e: any) => {
    Animated.spring(scale, {
      toValue: spring.press.tab.scale,
      useNativeDriver: true,
      speed: spring.press.tab.speed,
      bounciness: spring.press.tab.bounciness,
    }).start();
    props.onPressIn?.(e);
  };

  const handlePressOut = (e: any) => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: spring.press.tab.speed,
      bounciness: spring.press.tab.bounciness,
    }).start();
    props.onPressOut?.(e);
  };

  return (
    <TouchableOpacity
      {...props}
      activeOpacity={1}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', transform: [{ scale }] }}>
        {props.children}
      </Animated.View>
    </TouchableOpacity>
  );
};

export const TabNavigator = () => {
  const { colors } = useTheme();
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarButton: (props) => <TabBarButton {...props} />,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: sizes.hairline,
          borderTopColor: colors.badgeBorder,
          height: sizes.tabBar,
          paddingHorizontal: spacing.ml,
          paddingBottom: spacing.s,
        },
        tabBarActiveTintColor: colors.brandText,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: type.caption,
      }}
    >
      <Tab.Screen
        name={SCREENS.HOME_TAB}
        component={StackNavigator}
        options={{
          tabBarLabel: t('tabHome'),
          tabBarIcon: ({ color, focused }) => (
            <HomeIcon size={sizes.icon.tab} color={color} focused={focused} />
          )
        }}
      />
      <Tab.Screen
        name={SCREENS.FAVOURITES_TAB}
        component={FavouritesScreen}
        options={{
          tabBarLabel: t('tabFav'),
          tabBarIcon: ({ color, focused }) => (
            <HeartIcon size={sizes.icon.tab} color={color} focused={focused} />
          )
        }}
      />

      {/* 1.2: My Bar is the third tab, Add Recipe moves to fourth (prototype tab bar). */}
      <Tab.Screen
        name={SCREENS.MY_BAR_TAB}
        component={MyBarScreen}
        options={{
          tabBarLabel: t('tabKitchen'),
          tabBarIcon: ({ color }) => <GlassIcon size={sizes.icon.tab} color={color} />,
          // The tour's "What's at home?" step points at this tab.
          tabBarButton: props => (
            <CoachTarget id="bartab" style={{ flex: 1 }}>
              <TabBarButton {...props} />
            </CoachTarget>
          ),
        }}
      />
      <Tab.Screen
        name={SCREENS.ADD_RECIPE_TAB}
        component={AddRecipeScreen}
        options={{
          tabBarLabel: t('tabAdd'),
          tabBarIcon: ({ color, focused }) => (
            <AddRecipeIcon size={sizes.icon.tab} color={color} focused={focused} />
          )
        }}
      />
    </Tab.Navigator>
  );
};
