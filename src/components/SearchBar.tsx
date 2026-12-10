import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { SearchIcon } from './icons';
import { radius, sizes, spacing, type } from '../theme';
import { useTheme } from '../context/ThemeContext';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
}

export const SearchBar = ({ value, onChangeText, placeholder }: SearchBarProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.badgeBorder }]}>
      <SearchIcon size={sizes.icon.l} color={colors.textMuted} />
      <TextInput
        style={[styles.input, { color: colors.title }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.searchPlaceholder}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: sizes.hairline,
    borderRadius: radius.control,
    paddingHorizontal: spacing.m,
    height: sizes.input,
  },
  input: {
    flex: 1,
    marginLeft: spacing.m,
    ...type.body,
  },
});
