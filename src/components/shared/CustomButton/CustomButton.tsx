import React, {ReactElement, useMemo} from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {GestureResponderEvent} from 'react-native/Libraries/Types/CoreEventTypes';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {colors} from '../../../theme/colors';
import {CustomText} from '../CustomText';
import {scale} from 'react-native-size-matters';

const theme = createCustomTheme();

interface Styles {
  container: ViewStyle;
  touchable: ViewStyle;
  contentContainer: ViewStyle;
  text: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {},
  touchable: {
    flexGrow: 1,
    borderRadius: scale(15),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: theme.spacing.l,
    maxHeight: scale(42.8),
    height: scale(42.8),
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    color: colors.white,
    paddingVertical: scale(7.5),
    paddingHorizontal: scale(15),
    alignSelf: 'center',
  },
});

interface Props {
  testID?: string;
  onPress: (
    event: GestureResponderEvent | React.BaseSyntheticEvent | undefined,
  ) => void | Promise<void>;
  containerStyle?: StyleProp<ViewStyle> | undefined;
  btnContainerStyle?: StyleProp<ViewStyle> | undefined;
  style?: StyleProp<TextStyle> | undefined;
  text: string | ReactElement;
  disabled?: boolean;
  active?: boolean;
  touchableBackgroundColor?: string;
  textColor?: string;
  IconComponent?: ReactElement;
  hasBackView?: boolean;
}

export default function CustomButton({
  testID = undefined,
  onPress,
  containerStyle = {},
  btnContainerStyle = {},
  style = {},
  text,
  disabled = false,
  active = true,
  touchableBackgroundColor = colors.primaryGreen,
  textColor = colors.white,
  IconComponent,
  hasBackView = false,
}: Props) {
  const containerBackViewStyle = useMemo(() => {
    if (hasBackView) {
      return {
        borderWidth: 1,
        borderBottomWidth: 0,
        borderColor: colors.grey,
        borderTopStartRadius: scale(15),
        borderTopEndRadius: scale(15),
        backgroundColor: colors.white,
        paddingTop: 16,
        marginBottom: 20,
      };
    }
    return {};
  }, [hasBackView]);

  const touchableBackgroundColorMemo = useMemo(() => {
    if (active && touchableBackgroundColor) {
      return touchableBackgroundColor;
    }
    return colors.primary400;
  }, [active, touchableBackgroundColor]);

  const textColorMemo = useMemo(() => {
    if (active && textColor) {
      return textColor;
    }
    return colors.white;
  }, [active, textColor]);

  return (
    <View style={[styles.container, containerBackViewStyle, containerStyle]}>
      <TouchableOpacity
        testID={testID}
        onPress={event => void onPress(event)}
        style={[
          styles.touchable,
          {backgroundColor: touchableBackgroundColorMemo},
          btnContainerStyle,
        ]}
        disabled={disabled}>
        <View style={styles.contentContainer}>
          <CustomText
            text={text}
            variant="buttonText"
            style={[styles.text, style, {color: textColorMemo}]}
          />
          {IconComponent ? IconComponent : null}
        </View>
      </TouchableOpacity>
    </View>
  );
}
