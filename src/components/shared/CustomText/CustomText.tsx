import React, { ReactElement } from 'react';
import {
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';
import {TextVariant} from '../../../theme/textVariants';
import {useTheme} from '@shopify/restyle';
import {Theme} from '../../../theme/createCustomTheme';
import { colors } from 'src/theme/colors';

interface Styles {
  text: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  text: {
    alignSelf: 'flex-start',
  },
});

interface Props {
  text: string | number | ReactElement;
  text2?: string | number | ReactElement;
  variant: TextVariant;
  testID?: string;
  style?: StyleProp<ViewStyle> | StyleProp<TextStyle> | undefined;
  textColor?: string;
  onPress?: (event: GestureResponderEvent) => void;
  numberOfLines?: number;
}

export default function CustomText({
  text,
  text2,
  variant,
  testID = undefined,
  style = {},
  textColor,
  ...rest
}: Props) {
  const theme = useTheme<Theme>();

  return (
    <Text
      testID={testID}
      style={[
        styles.text,
        theme.textVariants[variant],
        style,
        textColor ? {color: textColor} : {},
      ]}
      {...rest}>
      {text}
      <Text style={[styles.text, {color: colors.green400}]}>{text2 ? ` ${text2}` : null}</Text>
    </Text>
  );
}
