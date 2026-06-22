import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useAppNavigation} from '../../navigation/NavigationContext';
import {colors, fonts, layout} from '../../constants/theme';

export function EventDetailHeader() {
  const {goBack} = useAppNavigation();
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={goBack}
      style={[
        styles.EventDetailHeaderFacetChassis,
        {paddingTop: insets.top + 16},
      ]}
      hitSlop={8}>
      {({pressed}) => (
        <Text
          style={[
            styles.EventDetailHeaderBackFiligree,
            pressed && styles.EventDetailHeaderPressedDim,
          ]}>
          ← Back
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  EventDetailHeaderFacetChassis: {
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },
  EventDetailHeaderBackFiligree: {
    color: colors.red,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 19.5,
  },
  EventDetailHeaderPressedDim: {
    opacity: 0.7,
  },
});
