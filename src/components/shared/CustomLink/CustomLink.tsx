import {
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';
import {useMemo} from 'react';
import {CustomText} from '../CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {fontFamilies} from '../../../theme/textVariants';
import {colors} from '../../../theme/colors';
import {scale} from 'react-native-size-matters';

const theme = createCustomTheme();

interface Styles {
  text: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  text: {
    paddingVertical: scale(3.8),
  },
});

type LinkType = 'general' | 'underlined-link' | 'link1' | 'link2';
type Variant = 'buttonText' | 'body' | 'text' | 'link';

interface Props {
  type?: LinkType | undefined;
  testID?: string;
  onPress: (event: GestureResponderEvent) => void;
  text: string;
  style?: StyleProp<ViewStyle>;
}

export default function CustomLink({
  testID = undefined,
  type = 'general',
  onPress,
  text,
  style = {},
}: Props) {
  const variant = useMemo<Variant>(() => {
    switch (type) {
      case 'general':
        return 'buttonText';
      case 'link1':
        return 'body';
      case 'link2':
        return 'text';
      default:
        return 'link';
    }
  }, [type]);

  const dynamicStyle = useMemo<TextStyle>(() => {
    switch (type) {
      case 'underlined-link':
        return {
          color: theme.colors.typographyLinks,
          textDecorationLine: 'underline',
        };
      case 'link2':
        return {
          fontFamily: fontFamilies.bold,
          fontWeight: '600',
          color: colors.primaryGreen,
        };
      case 'general':
        return {
          fontFamily: fontFamilies.bold,
          fontWeight: '600',
          fontSize: 18,
        };
      default:
        return {};
    }
  }, [type]);

  return (
    <CustomText
      testID={testID}
      text={text}
      variant={variant}
      style={[styles.text, style, dynamicStyle]}
      onPress={onPress}
    />
  );
}
