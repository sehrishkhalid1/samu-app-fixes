import {StyleProp, StyleSheet, TextStyle, ViewStyle} from 'react-native';
import React from 'react';
import {CustomText} from '../CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {scale, vs} from 'react-native-size-matters';
import { colors } from 'src/theme/colors';

interface Styles {
  text: TextStyle;
}


const styles = StyleSheet.create<Styles>({
  text: {
    paddingVertical: vs(3.5),
    color: colors.red400,
  },
});

interface Props {
  message: string;
  numberOfLines?: number | undefined;
  containerStyle?: StyleProp<ViewStyle> | undefined;
}

export default function CustomHintText({
  message,
  numberOfLines = 1,
  containerStyle = {},
}: Props) {
  return (
    <CustomText
      text={message}
      variant="small"
      style={[styles.text, containerStyle]}
      numberOfLines={numberOfLines}
    />
  );
}
