import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import type {TaxiTier} from '../../data/taxi';
import {colors, fonts} from '../../constants/theme';

type TaxiTierCardProps = {
  tier: TaxiTier;
  onBookNow: () => void;
  onScheduleRide: () => void;
};

export function TaxiTierCard({
  tier,
  onBookNow,
  onScheduleRide,
}: TaxiTierCardProps) {
  return (
    <View style={styles.TaxiTierCardFacetChassis}>
      <Text style={styles.TaxiTierCardTitleFiligree}>{tier.title}</Text>
      <Text style={styles.TaxiTierCardDescriptionFiligree}>
        {tier.description}
      </Text>

      <View style={styles.TaxiTierCardMetricsLintel}>
        <View style={styles.TaxiTierCardMetricEnclave}>
          <Text style={styles.TaxiTierCardMetricLabelFiligree}>Rate</Text>
          <Text style={styles.TaxiTierCardRateFiligree}>{tier.ratePerKm}</Text>
        </View>
        <View style={styles.TaxiTierCardMetricEnclave}>
          <Text style={styles.TaxiTierCardMetricLabelFiligree}>Est. Wait</Text>
          <Text style={styles.TaxiTierCardWaitFiligree}>
            {tier.estimatedWaitMinutes} min
          </Text>
        </View>
      </View>

      <View style={styles.TaxiTierCardActionsLintel}>
        <Pressable
          onPress={onBookNow}
          style={({pressed}) => [
            styles.TaxiTierCardBookPortico,
            pressed && styles.TaxiTierCardPressedDim,
          ]}>
          <Text style={styles.TaxiTierCardActionFiligree}>Book Now</Text>
        </Pressable>
        <Pressable
          onPress={onScheduleRide}
          style={({pressed}) => [
            styles.TaxiTierCardSchedulePortico,
            pressed && styles.TaxiTierCardPressedDim,
          ]}>
          <Text style={styles.TaxiTierCardActionFiligree}>Schedule Ride</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  TaxiTierCardFacetChassis: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  TaxiTierCardTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 16,
    lineHeight: 24,
  },
  TaxiTierCardDescriptionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 2,
  },
  TaxiTierCardMetricsLintel: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 12,
  },
  TaxiTierCardMetricEnclave: {
    gap: 3,
  },
  TaxiTierCardMetricLabelFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 1.5,
    lineHeight: 15,
    textTransform: 'uppercase',
  },
  TaxiTierCardRateFiligree: {
    color: colors.red,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  TaxiTierCardWaitFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  TaxiTierCardActionsLintel: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  TaxiTierCardBookPortico: {
    alignItems: 'center',
    backgroundColor: colors.red,
    flex: 1,
    height: 40,
    justifyContent: 'center',
  },
  TaxiTierCardSchedulePortico: {
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    flex: 1,
    height: 40,
    justifyContent: 'center',
  },
  TaxiTierCardActionFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
  },
  TaxiTierCardPressedDim: {
    opacity: 0.85,
  },
});
