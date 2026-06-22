import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

const DOT_SIZE = 16;
const SWING_DISTANCE = 40;
const SHADOW_SHIFT = 28;
const ANIM_DURATION = 425;

const DOT_GRADIENTS: [string, string][] = [
  ['#385c78', '#325774'],
  ['#325774', '#47536a'],
  ['#4a5369', '#6b4d59'],
  ['#744c55', '#954646'],
  ['#9c4543', '#bb4034'],
  ['#c33f31', '#d83b27'],
  ['#da3b26', '#db412c'],
];

const SHADOW_COLORS = {
  default: '#e3dbd2',
  left: '#d5d8d6',
  right: '#eed3ca',
};

type SwingDotProps = {
  colors: [string, string];
  style?: StyleProp<ViewStyle>;
};

function SwingDot({colors: [leftColor, rightColor], style}: SwingDotProps) {
  return (
    <Animated.View style={[styles.LoaderSwingDot, style]}>
      <View style={[styles.LoaderSwingDotHalf, {backgroundColor: leftColor}]} />
      <View style={[styles.LoaderSwingDotHalf, {backgroundColor: rightColor}]} />
    </Animated.View>
  );
}

function StaticDot({colors: [leftColor, rightColor]}: {colors: [string, string]}) {
  return (
    <View style={styles.LoaderSwingDot}>
      <View style={[styles.LoaderSwingDotHalf, {backgroundColor: leftColor}]} />
      <View style={[styles.LoaderSwingDotHalf, {backgroundColor: rightColor}]} />
    </View>
  );
}

export function LoaderSwingProgress() {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: ANIM_DURATION,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: ANIM_DURATION,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [anim]);

  const swingLeftRotate = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['0deg', '0deg', '50deg'],
  });

  const swingLeftTranslateX = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, -SWING_DISTANCE],
  });

  const swingRightRotate = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: ['-50deg', '0deg', '0deg'],
  });

  const swingRightTranslateX = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [SWING_DISTANCE, 0, 0],
  });

  const shadowLeftOpacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.5, 0.5, 0.125],
  });

  const shadowLeftTranslateX = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, -SHADOW_SHIFT],
  });

  const shadowRightOpacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.125, 0.5, 0.5],
  });

  const shadowRightTranslateX = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [SHADOW_SHIFT, 0, 0],
  });

  const swingLeftStyle = {
    transform: [
      {rotate: swingLeftRotate},
      {translateX: swingLeftTranslateX},
    ],
  };

  const swingRightStyle = {
    transform: [
      {rotate: swingRightRotate},
      {translateX: swingRightTranslateX},
    ],
  };

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
      accessibilityState={{busy: true}}
      style={styles.LoaderSwingFacetChassis}>
      <View style={styles.LoaderSwingRow}>
        <SwingDot colors={DOT_GRADIENTS[0]} style={swingLeftStyle} />
        {DOT_GRADIENTS.slice(1, 6).map((gradient, index) => (
          <StaticDot key={index} colors={gradient} />
        ))}
        <SwingDot colors={DOT_GRADIENTS[6]} style={swingRightStyle} />
      </View>

      <View style={styles.LoaderSwingShadowRow}>
        <Animated.View
          style={[
            styles.LoaderSwingShadow,
            styles.LoaderSwingShadowLeft,
            {
              opacity: shadowLeftOpacity,
              transform: [{translateX: shadowLeftTranslateX}],
            },
          ]}
        />
        {Array.from({length: 5}).map((_, index) => (
          <View
            key={index}
            style={[
              styles.LoaderSwingShadow,
              {backgroundColor: SHADOW_COLORS.default},
            ]}
          />
        ))}
        <Animated.View
          style={[
            styles.LoaderSwingShadow,
            styles.LoaderSwingShadowRight,
            {
              opacity: shadowRightOpacity,
              transform: [{translateX: shadowRightTranslateX}],
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  LoaderSwingFacetChassis: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: DOT_SIZE * 7,
  },
  LoaderSwingRow: {
    flexDirection: 'row',
    height: DOT_SIZE,
  },
  LoaderSwingDot: {
    borderRadius: DOT_SIZE / 2,
    flexDirection: 'row',
    height: DOT_SIZE,
    overflow: 'hidden',
    width: DOT_SIZE,
  },
  LoaderSwingDotHalf: {
    flex: 1,
    height: DOT_SIZE,
  },
  LoaderSwingShadowRow: {
    flexDirection: 'row',
    marginTop: DOT_SIZE * 1.5,
  },
  LoaderSwingShadow: {
    borderRadius: DOT_SIZE / 2,
    height: DOT_SIZE * 0.25,
    width: DOT_SIZE,
  },
  LoaderSwingShadowLeft: {
    backgroundColor: SHADOW_COLORS.left,
  },
  LoaderSwingShadowRight: {
    backgroundColor: SHADOW_COLORS.right,
  },
});
