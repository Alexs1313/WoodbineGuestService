import React from 'react';

import {MenuProvider} from '../context/MenuContext';
import {ServicesProvider} from '../context/ServicesContext';
import {NavigationProvider} from './NavigationContext';
import {AppShell} from './AppShell';

export function AppNavigator() {
  return (
    <NavigationProvider>
      <ServicesProvider>
        <MenuProvider>
          <AppShell />
        </MenuProvider>
      </ServicesProvider>
    </NavigationProvider>
  );
}
