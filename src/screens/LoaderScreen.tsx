import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {LoaderSwingProgress} from '../components/nav/LoaderSwingProgress';
import {APP_DISPLAY_NAME, APP_TAGLINE} from '../constants/brand';
import {colors, fonts, layout, radius} from '../constants/theme';
import {icons} from '../data/assets';
import {useAdaptive} from '../hooks/useAdaptive';

type LoaderScreenProps = {
  onComplete: () => void;
};

export function LoaderScreen({onComplete}: LoaderScreenProps) {
  const progress = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();
  const adaptive = useAdaptive();

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 4500,
      useNativeDriver: false,
    });

    animation.start(({finished}) => {
      if (finished) {
        onComplete();
      }
    });

    return () => animation.stop();
  }, [onComplete, progress]);

  return (
    <View style={styles.LoaderScreenFacetChassis}>
      <ImageBackground
        source={icons.loaderBg}
        style={styles.LoaderScreenBackground}
        resizeMode="cover">
        <View style={styles.LoaderScreenOverlayVeil} />
        <View
          style={[
            styles.LoaderScreenContent,
            {paddingTop: insets.top + adaptive.verticalScale(80)},
          ]}>
          <Text style={styles.LoaderScreenTitleFiligree}>
            {APP_DISPLAY_NAME}
          </Text>
          <Text style={styles.LoaderScreenTaglineFiligree}>{APP_TAGLINE}</Text>

          <Image
            source={icons.loaderLogo}
            style={[
              styles.LoaderScreenLogoSigil,
              {
                width: adaptive.logoSize,
                height: adaptive.logoSize,
              },
            ]}
            resizeMode="contain"
          />
        </View>

        <View
          style={[
            styles.LoaderScreenFooter,
            {paddingBottom: insets.bottom + adaptive.verticalScale(36)},
          ]}>
          <LoaderSwingProgress />
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  LoaderScreenFacetChassis: {
    backgroundColor: colors.black,
    flex: 1,
  },
  LoaderScreenBackground: {
    flex: 1,
  },
  LoaderScreenOverlayVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.loaderOverlay,
  },
  LoaderScreenContent: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 30,
  },

  LoaderScreenTitleFiligree: {
    color: colors.textHeading,
    fontFamily: fonts.sansBold,
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 36,
    marginBottom: 12,
    textAlign: 'center',
  },

  LoaderScreenTaglineFiligree: {
    color: colors.white,
    fontFamily: fonts.sansMedium,
    fontSize: 16,
    fontStyle: 'italic',
    fontWeight: '500',
    lineHeight: 24,
    marginBottom: 48,
    textAlign: 'center',
  },

  LoaderScreenLogoSigil: {
    borderRadius: radius.logo,
    shadowColor: colors.white,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.35,
    shadowRadius: 18,
  },
  LoaderScreenFooter: {
    alignItems: 'center',
    paddingHorizontal: layout.screenPadding,
  },
});
