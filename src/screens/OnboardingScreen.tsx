import React, {useState} from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/buttons/PrimaryButton';
import {OnboardingProgress} from '../components/nav/OnboardingProgress';
import {colors, fonts, layout} from '../constants/theme';
import {ONBOARDING_STEPS} from '../data/onboarding';

type OnboardingScreenProps = {
  onComplete: () => void;
};

export function OnboardingScreen({onComplete}: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const [stepIndex, setStepIndex] = useState(0);

  const step = ONBOARDING_STEPS[stepIndex];
  const isLastStep = stepIndex === ONBOARDING_STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
      return;
    }
    setStepIndex(prev => prev + 1);
  };

  return (
    <View style={styles.OnboardingScreenFacetChassis}>
      <ImageBackground
        source={require('../assets/guest-service-onboard-bg3.png')}
        style={styles.OnboardingScreenBackground}
        resizeMode="cover">
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}>
          <View
            style={[
              styles.OnboardingScreenContent,
              {paddingBottom: insets.bottom + 52},
            ]}>
            <View style={styles.OnboardingScreenFooterPanel}>
              <OnboardingProgress
                total={ONBOARDING_STEPS.length}
                activeIndex={stepIndex}
              />

              <Text style={styles.OnboardingScreenTitleFiligree}>
                {step.title}
              </Text>

              <Text style={styles.OnboardingScreenDescriptionFiligree}>
                {step.description}
              </Text>

              <PrimaryButton
                label={step.buttonLabel}
                onPress={handleNext}
                fullWidth
                style={styles.OnboardingScreenPrimaryAction}
              />
            </View>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  OnboardingScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  OnboardingScreenBackground: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  OnboardingScreenDiagonalVeil: {
    backgroundColor: colors.onboardingVeil,
    bottom: '28%',
    height: 250,
    left: -113,
    position: 'absolute',
    transform: [{rotate: '-18.46deg'}],
    width: 547,
  },

  OnboardingScreenContent: {
    justifyContent: 'flex-end',
    minHeight: '100%',
    paddingHorizontal: layout.onboardingPadding,
  },
  OnboardingScreenFooterPanel: {
    gap: 0,
    paddingTop: 44,
  },

  OnboardingScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 30,
    fontWeight: '400',
    lineHeight: 37.5,
    marginTop: 44,
  },
  OnboardingScreenDescriptionFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 24.75,
    marginBottom: 36,
    marginTop: 16,
  },
  OnboardingScreenPrimaryAction: {
    marginTop: 0,
  },
});
