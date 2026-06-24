import {Platform} from 'react-native';

import {fonts} from './fonts';

export const DESIGN_WIDTH = 393;
export const DESIGN_HEIGHT = 852;

export const colors = {
  background: 'rgb(23, 1, 1)',
  backgroundEnd: 'rgb(15, 12, 12)',
  surface: '#242424',
  surfaceRaised: '#2e2e2e',
  red: '#d42b2b',
  emergency: '#ff5a5a',
  redDark: '#3c0101',
  textPrimary: '#f5f5f5',
  textHeading: '#f2f2f2',
  textMuted: '#a0a0a0',
  statusSubmitted: '#a0a0a0',
  statusInProgress: '#e8a040',
  statusCompleted: '#4ade80',
  progressInactive: '#2e2e2e',
  progressTrack: '#444444',
  tabBar: '#141414',
  tabInactive: '#8a8a8a',
  black: '#000000',
  white: '#ffffff',
  loaderOverlay: 'rgba(0, 0, 0, 0.45)',
  onboardingVeil: 'rgba(60, 1, 1, 0.2)',
  divider: '#2e2e2e',
};

export const spacing = {
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  xxl: 28,
};

export const radius = {
  card: 18,
  button: 0,
  logo: 22,
};

export const fontSize = {
  caption: 11,
  small: 13,
  body: 15,
  title: 28,
  onboardingTitle: 30,
  subtitle: 16,
};

export const layout = {
  screenPadding: 20,
  onboardingPadding: 28,
  buttonHeight: 45.5,
  logoSize: 200,
  tabHeight: 80,
  tabIconSize: 22,
};

export const topInset = (value: number) =>
  Platform.OS === 'android' ? Math.max(value, 30) : value;

export {fonts};
