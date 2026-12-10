import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { opacity, radius, sizes, spacing, type } from '../theme';
import { useTheme } from '../context/ThemeContext';

interface BadgeProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

const BadgeComponent = ({ label, active = false, onPress }: BadgeProps) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: colors.badgeBG, borderColor: colors.badgeBorder },
        active && { backgroundColor: colors.activeBadgeBG, borderColor: colors.activeBadgeBG }
      ]}
      onPress={onPress}
      activeOpacity={opacity.pressed}
    >
      <Text style={[
        styles.label,
        { color: colors.badgeTitle },
        active && { color: colors.text }
      ]}>{label}</Text>
    </TouchableOpacity>
  );
};

export const Badge = React.memo(BadgeComponent);

const styles = StyleSheet.create({
  container: {
    borderWidth: sizes.hairline,
    borderRadius: radius.pill,
    paddingVertical: spacing.s,
    paddingHorizontal: spacing.m,
    alignSelf: 'flex-start',
    marginRight: spacing.s,
    marginBottom: spacing.s,
  },
  label: type.label,
});
