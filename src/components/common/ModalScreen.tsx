import React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {colors} from '../../constants/theme';

type ModalScreenProps = {
  visible: boolean;
  children: React.ReactNode;
  cardStyle?: StyleProp<ViewStyle>;
};

export function ModalScreen({visible, children, cardStyle}: ModalScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen">
      <View style={styles.ModalScreenOverlayFacetChassis}>
        <ScrollView
          style={styles.ModalScreenScrollFacetChassis}
          contentContainerStyle={[
            styles.ModalScreenScrollContent,
            {
              paddingBottom: insets.bottom + 16,
              paddingHorizontal: 24,
              paddingTop: insets.top + 16,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={[styles.ModalScreenCardFacetChassis, cardStyle]}>
            {children}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  ModalScreenOverlayFacetChassis: {
    backgroundColor: colors.loaderOverlay,
    flex: 1,
  },
  ModalScreenScrollFacetChassis: {
    flex: 1,
  },
  ModalScreenScrollContent: {
    flexGrow: 1,
  },
  ModalScreenCardFacetChassis: {
    backgroundColor: colors.surface,
    padding: 24,
    width: '100%',
  },
});
