import React from 'react';
import {Image, Modal, Pressable, StyleSheet, Text, View} from 'react-native';

import {transportImages} from '../../data/assets';
import {colors, fonts, layout} from '../../constants/theme';

type RideConfirmedModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function RideConfirmedModal({visible, onClose}: RideConfirmedModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.RideConfirmedModalOverlayFacetChassis}>
        <View style={styles.RideConfirmedModalCardFacetChassis}>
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
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  RideConfirmedModalOverlayFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.loaderOverlay,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  RideConfirmedModalCardFacetChassis: {
    backgroundColor: colors.surface,
    padding: 24,
    width: '100%',
  },
  RideConfirmedModalTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 18,
    lineHeight: 27,
    textAlign: 'center',
  },
  RideConfirmedModalIconEnclave: {
    alignItems: 'center',
    marginTop: 17,
    marginBottom: 8,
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
