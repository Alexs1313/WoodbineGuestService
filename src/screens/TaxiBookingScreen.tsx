import React, {useCallback, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {RideConfirmedModal} from '../components/transport/RideConfirmedModal';
import {ScheduleRideModal} from '../components/transport/ScheduleRideModal';
import {TaxiTierCard} from '../components/transport/TaxiTierCard';
import {getTaxiTierById, TAXI_TIERS} from '../data/taxi';
import {colors, fonts, layout} from '../constants/theme';

export function TaxiBookingScreen() {
  const insets = useSafeAreaInsets();
  const [scheduleTierId, setScheduleTierId] = useState<string | null>(null);
  const [showConfirmed, setShowConfirmed] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('12/09/2026');
  const [schedulePickupTime, setSchedulePickupTime] = useState('12:00');

  const scheduleTier = scheduleTierId
    ? getTaxiTierById(scheduleTierId) ?? null
    : null;

  const handleBookNow = useCallback(() => {
    setShowConfirmed(true);
  }, []);

  const handleScheduleRide = useCallback((tierId: string) => {
    setScheduleTierId(tierId);
  }, []);

  const handleConfirmSchedule = useCallback(() => {
    setScheduleTierId(null);
    setShowConfirmed(true);
  }, []);

  const handleCancelSchedule = useCallback(() => {
    setScheduleTierId(null);
  }, []);

  const handleCloseConfirmed = useCallback(() => {
    setShowConfirmed(false);
  }, []);

  return (
    <View style={styles.TaxiBookingScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.TaxiBookingScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingTop: insets.top + 16}}>
          <Text style={styles.TaxiBookingScreenTitleFiligree}>
            Taxi Booking
          </Text>
        </View>

        <View style={styles.TaxiBookingScreenListEnclave}>
          {TAXI_TIERS.map(tier => (
            <View key={tier.id} style={styles.TaxiBookingScreenCardWrap}>
              <TaxiTierCard
                tier={tier}
                onBookNow={handleBookNow}
                onScheduleRide={() => handleScheduleRide(tier.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>

      <ScheduleRideModal
        visible={scheduleTierId !== null}
        tier={scheduleTier}
        date={scheduleDate}
        pickupTime={schedulePickupTime}
        onChangeDate={setScheduleDate}
        onChangePickupTime={setSchedulePickupTime}
        onConfirm={handleConfirmSchedule}
        onCancel={handleCancelSchedule}
      />

      <RideConfirmedModal
        visible={showConfirmed}
        onClose={handleCloseConfirmed}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  TaxiBookingScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },

  TaxiBookingScreenScrollContent: {
    flexGrow: 1,
  },

  TaxiBookingScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },
  TaxiBookingScreenListEnclave: {
    paddingHorizontal: 10,
  },

  TaxiBookingScreenCardWrap: {
    marginBottom: 4,
  },
});
