import React from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  onPress: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

interface Styles {
  container: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {},
});

export default function CustomTouchableSVG({
  children,
  onPress,
  containerStyle,
  disabled = false,
}: Props) {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={[styles.container, containerStyle]}
    >
      {children}
    </TouchableOpacity>
  );
}
