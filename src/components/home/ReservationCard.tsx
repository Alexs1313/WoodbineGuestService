import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';

import type {GuestReservation} from '../../data/home';
import {colors, fonts} from '../../constants/theme';

type ReservationCardProps = {
  reservation: GuestReservation;
};

type ReservationFieldProps = {
  label: string;
  value: string;
};

function ReservationField({label, value}: ReservationFieldProps) {
  return (
    <View style={styles.ReservationCardFieldEnclave}>
      <Text style={styles.ReservationCardFieldLabelFiligree}>{label}</Text>
      <Text style={styles.ReservationCardFieldValueFiligree}>{value}</Text>
    </View>
  );
}

export function ReservationCard({reservation}: ReservationCardProps) {
  return (
    <View style={styles.ReservationCardFacetChassis}>
      <View style={styles.ReservationCardImageEnclave}>
        <Image
          source={require('../../assets/guest-service-onboard-bg3.png')}
          style={styles.ReservationCardImageSigil}
          resizeMode="cover"
        />
      </View>

      <View style={styles.ReservationCardBodyEnclave}>
        <Text style={styles.ReservationCardSectionFiligree}>
          Your Reservation
        </Text>

        <View style={styles.ReservationCardGridLintel}>
          <ReservationField
            label="Confirmation"
            value={reservation.confirmation}
          />
          <ReservationField label="Room" value={reservation.room} />
          <ReservationField label="Check-In" value={reservation.checkIn} />
          <ReservationField label="Check-Out" value={reservation.checkOut} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ReservationCardFacetChassis: {
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  ReservationCardImageEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 196,
    overflow: 'hidden',
    width: '100%',
  },
  ReservationCardImageSigil: {
    height: '100%',
    width: '100%',
  },
  ReservationCardBodyEnclave: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  ReservationCardSectionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 2,
    lineHeight: 15,
    textTransform: 'uppercase',
  },
  ReservationCardGridLintel: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
    rowGap: 14,
  },
  ReservationCardFieldEnclave: {
    width: '50%',
  },
  ReservationCardFieldLabelFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    lineHeight: 16.5,
  },
  ReservationCardFieldValueFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
    marginTop: 3,
  },
});
