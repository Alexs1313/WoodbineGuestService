import {Platform} from 'react-native';

const ios = {
  serifBold: 'Georgia',
  sansRegular: 'System',
  sansMedium: 'System',
  sansSemiBold: 'System',
  sansBold: 'System',
};

const android = {
  serifBold: 'serif',
  sansRegular: 'sans-serif',
  sansMedium: 'sans-serif-medium',
  sansSemiBold: 'sans-serif-medium',
  sansBold: 'sans-serif',
};

const platformFonts = Platform.OS === 'ios' ? ios : android;

export const fonts = {
  serifBold: platformFonts.serifBold,
  sansRegular: platformFonts.sansRegular,
  sansMedium: platformFonts.sansMedium,
  sansSemiBold: platformFonts.sansSemiBold,
  sansBold: platformFonts.sansBold,
};
