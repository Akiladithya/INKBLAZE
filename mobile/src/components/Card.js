import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius } from '../utils/theme';

const Card = ({
  children,
  variant = 'default', // 'default', 'elevated', 'outline'
  padding = true,
  style,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: Colors.bg.tertiary,
          ...Colors.shadow.lg,
        };
      case 'outline':
        return {
          backgroundColor: Colors.bg.secondary,
          borderWidth: 1,
          borderColor: Colors.border.light,
        };
      case 'default':
      default:
        return {
          backgroundColor: Colors.bg.secondary,
          ...Colors.shadow.md,
        };
    }
  };

  return (
    <View
      style={[
        styles.card,
        getVariantStyles(),
        padding && { padding: Spacing.lg },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
});

export default Card;
