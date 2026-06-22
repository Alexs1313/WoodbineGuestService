import type {ImageSourcePropType} from 'react-native';

import {onboardingBackgrounds} from './assets';

export type OnboardingStep = {
  background: ImageSourcePropType;
  title: string;
  description: string;
  buttonLabel: string;
};

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    background: onboardingBackgrounds.step1,
    title: 'Welcome To Your Stay',
    description:
      'Access resort services, dining, events, and local recommendations in one place.',
    buttonLabel: 'Continue',
  },
  {
    background: onboardingBackgrounds.step2,
    title: 'Request Guest Services',
    description:
      'Order additional amenities and contact the concierge whenever assistance is needed.',
    buttonLabel: 'Continue',
  },
  {
    background: onboardingBackgrounds.step3,
    title: 'Discover Experiences',
    description:
      'Browse upcoming events and explore recommended attractions near the property.',
    buttonLabel: 'Continue',
  },
  {
    background: onboardingBackgrounds.step4,
    title: 'Dining & Transportation',
    description:
      'Order food, review menus, and schedule transportation directly from the app.',
    buttonLabel: 'Get Started',
  },
];
