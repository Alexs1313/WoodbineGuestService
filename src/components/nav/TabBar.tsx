import React from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {tabIcons} from '../../data/assets';
import type {GuestTab} from '../../navigation/types';
import {colors, layout} from '../../constants/theme';

const TAB_ORDER: GuestTab[] = [
  'HomeTab',
  'ServicesTab',
  'ScheduleTab',
  'DiningTab',
  'LocationTab',
  'TransportTab',
];

const TAB_ICON_SOURCES = {
  HomeTab: tabIcons.home,
  ServicesTab: tabIcons.services,
  ScheduleTab: tabIcons.schedule,
  DiningTab: tabIcons.dining,
  LocationTab: tabIcons.location,
  TransportTab: tabIcons.transport,
} as const;

type TabBarProps = {
  activeTab: GuestTab;
  onSelectTab: (tab: GuestTab) => void;
};

export function TabBar({activeTab, onSelectTab}: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.TabBarFacetChassis,
        {paddingBottom: Math.max(insets.bottom, 10)},
      ]}>
      {TAB_ORDER.map(tabName => {
        const isFocused = tabName === activeTab;

        return (
          <Pressable
            key={tabName}
            onPress={() => onSelectTab(tabName)}
            style={styles.TabBarTabPortico}>
            <Image
              source={TAB_ICON_SOURCES[tabName]}
              style={[
                styles.TabBarIconSigil,
                {
                  tintColor: isFocused ? colors.red : colors.tabInactive,
                },
              ]}
              resizeMode="contain"
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  TabBarFacetChassis: {
    backgroundColor: colors.tabBar,
    flexDirection: 'row',
    minHeight: layout.tabHeight,
    paddingTop: 10,
  },
  TabBarTabPortico: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minHeight: 44,
  },
  TabBarIconSigil: {
    height: layout.tabIconSize,
    width: layout.tabIconSize,
  },
});
