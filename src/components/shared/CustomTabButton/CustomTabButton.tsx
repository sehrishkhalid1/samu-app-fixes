import React from 'react';
import {
  ViewStyle,
  StyleSheet,
  Image,
  ImageStyle,
  TextStyle,
  Pressable,
} from 'react-native';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {colors} from '../../../theme/colors';
import {CustomText} from '../CustomText';
import { scale } from 'react-native-size-matters';

const theme = createCustomTheme();

interface Props {
  active?: boolean;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  text: string;
  icon?: string;
  iconPosition?: 'left' | 'right';
  iconStyle?: ImageStyle;
}
interface Styles {
  container: ViewStyle;
  image: ImageStyle;
  text: TextStyle;
}
export default function CustomTabButton({
  active = false,
  text = '',
  textStyle = {},
  containerStyle = {},
  icon = '',
  iconPosition = 'left',
  iconStyle = {},
  ...rest
}: Props) {
  const styles = StyleSheet.create<Styles>({
    container: {
      flexDirection: iconPosition === 'left' ? 'row' : 'row-reverse',
      backgroundColor: active ? colors.primaryGreen : colors.white,
      borderRadius: 9999,
      paddingHorizontal: scale(22.4),
      paddingVertical: 12,
      shadowColor: colors.gray73, // Color of the shadow
      shadowOffset: {width: 0, height: 2}, // X and Y offset of the shadow
      shadowOpacity: 0.25, // Opacity of the shadow
      shadowRadius: 1,
      elevation: 3,
    },
    image: {},
    text: {
      color: active ? colors.white : colors.darkGreen,
    },
  });

  return (
    <Pressable style={[styles.container, containerStyle]} {...rest}>
      <Image source={icon} style={[styles.image, iconStyle]} />
      <CustomText
        text={text}
        variant={'label'}
        style={[styles.text, textStyle]}
      />
    </Pressable>
  );
}
