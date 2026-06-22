import React from 'react';
import {StyleSheet, View} from 'react-native';

import {colors} from '../../constants/theme';

type OnboardingProgressProps = {
  total: number;
  activeIndex: number;
};

export function OnboardingProgress({
  total,
  activeIndex,
}: OnboardingProgressProps) {
  return (
    <View style={styles.OnboardingProgressFacetChassis}>
      {Array.from({length: total}).map((_, index) => {
        const isActive = index === activeIndex;

        return (
          <View
            key={index}
            style={[
              styles.OnboardingProgressSegment,
              isActive && styles.OnboardingProgressSegmentActive,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  OnboardingProgressFacetChassis: {
    flexDirection: 'row',
    gap: 6,
  },
  OnboardingProgressSegment: {
    backgroundColor: colors.progressInactive,
    height: 3,
    width: 8,
  },
  OnboardingProgressSegmentActive: {
    backgroundColor: colors.red,
    width: 28,
  },
});
