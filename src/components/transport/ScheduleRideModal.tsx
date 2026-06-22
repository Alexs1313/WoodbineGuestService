import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import type {TaxiTier} from '../../data/taxi';
import {colors, fonts, layout} from '../../constants/theme';

type ScheduleRideModalProps = {
  visible: boolean;
  tier: TaxiTier | null;
  date: string;
  pickupTime: string;
  onChangeDate: (value: string) => void;
  onChangePickupTime: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ScheduleRideModal({
  visible,
  tier,
  date,
  pickupTime,
  onChangeDate,
  onChangePickupTime,
  onConfirm,
  onCancel,
}: ScheduleRideModalProps) {
  if (!tier) {
    return null;
  }

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.ScheduleRideModalOverlayFacetChassis}>
        <View style={styles.ScheduleRideModalCardFacetChassis}>
          <Text style={styles.ScheduleRideModalTitleFiligree}>
            Schedule {tier.title} Ride
          </Text>

          <Text style={styles.ScheduleRideModalFieldLabelFiligree}>Date</Text>
          <TextInput
            value={date}
            onChangeText={onChangeDate}
            placeholder="12/09/2026"
            placeholderTextColor={colors.textMuted}
            style={styles.ScheduleRideModalFieldInputFiligree}
          />

          <Text style={styles.ScheduleRideModalFieldLabelFiligree}>
            Pickup Time
          </Text>
          <TextInput
            value={pickupTime}
            onChangeText={onChangePickupTime}
            placeholder="12:00"
            placeholderTextColor={colors.textMuted}
            style={styles.ScheduleRideModalFieldInputFiligree}
          />

          <Pressable
            onPress={onConfirm}
            style={({pressed}) => [
              styles.ScheduleRideModalConfirmPortico,
              pressed && styles.ScheduleRideModalPressedDim,
            ]}>
            <Text style={styles.ScheduleRideModalConfirmFiligree}>
              Confirm Booking
            </Text>
          </Pressable>

          <Pressable
            onPress={onCancel}
            style={({pressed}) => [
              styles.ScheduleRideModalCancelPortico,
              pressed && styles.ScheduleRideModalPressedDim,
            ]}>
            <Text style={styles.ScheduleRideModalCancelFiligree}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  ScheduleRideModalOverlayFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.loaderOverlay,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  ScheduleRideModalCardFacetChassis: {
    backgroundColor: colors.surface,
    padding: 24,
    width: '100%',
  },
  ScheduleRideModalTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 18,
    lineHeight: 27,
  },
  ScheduleRideModalFieldLabelFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 2,
    lineHeight: 15,
    marginBottom: 8,
    marginTop: 20,
    textTransform: 'uppercase',
  },
  ScheduleRideModalFieldInputFiligree: {
    backgroundColor: colors.surfaceRaised,
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    height: 43.5,
    letterSpacing: 2,
    paddingHorizontal: 22,
    textTransform: 'uppercase',
  },
  ScheduleRideModalConfirmPortico: {
    alignItems: 'center',
    backgroundColor: colors.red,
    height: layout.buttonHeight,
    justifyContent: 'center',
    marginTop: 24,
  },
  ScheduleRideModalConfirmFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    lineHeight: 19.5,
  },
  ScheduleRideModalCancelPortico: {
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    height: layout.buttonHeight,
    justifyContent: 'center',
    marginTop: 8,
  },
  ScheduleRideModalCancelFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    lineHeight: 19.5,
  },
  ScheduleRideModalPressedDim: {
    opacity: 0.85,
  },
});
