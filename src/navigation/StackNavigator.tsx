import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { MocktailFinderScreen } from '../screens/MocktailFinderScreen';
import { RecipeDetailsScreen } from '../screens/RecipeDetailsScreen';
import { RandomScreen } from '../screens/RandomScreen';
import { AddRecipeScreen } from '../screens/AddRecipeScreen';
import { SCREENS } from '../constants/screens';
import { useTheme } from '../context/ThemeContext';
import { sizes, type } from '../theme';

const Stack = createStackNavigator();

export const StackNavigator = () => {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: sizes.hairline,
          borderBottomColor: colors.badgeBorder,
        },
        headerTintColor: colors.title,
        headerTitleStyle: type.titleS,
      }}
    >
      <Stack.Screen
        name={SCREENS.MOCKTAIL_FINDER}
        component={MocktailFinderScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.RANDOM_TAB}
        component={RandomScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SCREENS.RECIPE_DETAILS}
        component={RecipeDetailsScreen}
        options={{ headerShown: false }}
      />
      {/* The Add Recipe tab reuses this screen; here it is pushed with a recipe to edit. */}
      <Stack.Screen
        name={SCREENS.EDIT_RECIPE}
        component={AddRecipeScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
