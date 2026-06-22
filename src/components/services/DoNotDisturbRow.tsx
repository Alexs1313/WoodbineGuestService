import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {colors, fonts} from '../../constants/theme';

type DoNotDisturbRowProps = {
  enabled: boolean;
  onToggle: () => void;
};

export function DoNotDisturbRow({enabled, onToggle}: DoNotDisturbRowProps) {
  return (
    <View style={styles.DoNotDisturbRowFacetChassis}>
      <View style={styles.DoNotDisturbRowTextEnclave}>
        <Text style={styles.DoNotDisturbRowTitleFiligree}>Do Not Disturb</Text>
        <Text style={styles.DoNotDisturbRowSubtitleFiligree}>
          {enabled ? 'Room will not be serviced' : 'Room can be serviced'}
        </Text>
      </View>

      <Pressable
        onPress={onToggle}
        style={[
          styles.DoNotDisturbRowToggleTrack,
          enabled && styles.DoNotDisturbRowToggleTrackActive,
        ]}>
        <View
          style={[
            styles.DoNotDisturbRowToggleThumb,
            enabled && styles.DoNotDisturbRowToggleThumbActive,
          ]}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  DoNotDisturbRowFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  DoNotDisturbRowTextEnclave: {
    flex: 1,
    gap: 2,
  },
  DoNotDisturbRowTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  DoNotDisturbRowSubtitleFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
  },
  DoNotDisturbRowToggleTrack: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: 2,
    height: 26,
    justifyContent: 'center',
    paddingHorizontal: 3,
    width: 46,
  },
  DoNotDisturbRowToggleTrackActive: {
    alignItems: 'flex-end',
    backgroundColor: colors.red,
  },
  DoNotDisturbRowToggleThumb: {
    backgroundColor: colors.textPrimary,
    height: 20,
    width: 20,
  },
  DoNotDisturbRowToggleThumbActive: {},
});
