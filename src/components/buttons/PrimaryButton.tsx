import React from 'react';
import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native';

import {colors, fonts, layout} from '../../constants/theme';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
};

export function PrimaryButton({
  label,
  onPress,
  style,
  fullWidth = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.PrimaryButtonBtnPortico,
        fullWidth && styles.PrimaryButtonButtonWide,
        pressed && styles.PrimaryButtonButtonPressedDim,
        style,
      ]}>
      <Text style={styles.PrimaryButtonLabelFiligree}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  PrimaryButtonBtnPortico: {
    alignItems: 'center',
    backgroundColor: colors.red,
    height: layout.buttonHeight,
    justifyContent: 'center',
  },
  PrimaryButtonButtonWide: {
    width: '100%',
  },
  PrimaryButtonButtonPressedDim: {
    opacity: 0.85,
  },
  PrimaryButtonLabelFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
