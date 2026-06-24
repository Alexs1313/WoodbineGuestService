import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';

import {ModalScreen} from '../common/ModalScreen';
import {transportImages} from '../../data/assets';
import {colors, fonts, layout} from '../../constants/theme';

type RideConfirmedModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function RideConfirmedModal({visible, onClose}: RideConfirmedModalProps) {
  return (
    <ModalScreen visible={visible}>
      <Text style={styles.RideConfirmedModalTitleFiligree}>
        Your Ride has confirmed!
      </Text>

      <View style={styles.RideConfirmedModalIconEnclave}>
        <Image
          source={transportImages.rideConfirmed}
          style={styles.RideConfirmedModalIconSigil}
          resizeMode="contain"
        />
      </View>

      <Pressable
        onPress={onClose}
        style={({pressed}) => [
          styles.RideConfirmedModalClosePortico,
          pressed && styles.RideConfirmedModalPressedDim,
        ]}>
        <Text style={styles.RideConfirmedModalCloseFiligree}>Close</Text>
      </Pressable>
    </ModalScreen>
  );
}

const styles = StyleSheet.create({
  RideConfirmedModalTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 18,
    lineHeight: 27,
    textAlign: 'center',
  },
  RideConfirmedModalIconEnclave: {
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 17,
  },
  RideConfirmedModalIconSigil: {
    height: 80,
    width: 80,
  },
  RideConfirmedModalClosePortico: {
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    height: layout.buttonHeight,
    justifyContent: 'center',
    marginTop: 8,
  },
  RideConfirmedModalCloseFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    lineHeight: 19.5,
  },
  RideConfirmedModalPressedDim: {
    opacity: 0.85,
  },
});
