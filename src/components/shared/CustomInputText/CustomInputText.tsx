/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useState} from 'react';
import {GlobalError} from 'react-hook-form';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {moderateScale, ms, scale, vs} from 'react-native-size-matters';
import IonIcons from 'react-native-vector-icons/Ionicons';
import {
  KeyboardTypeOptions,
  TextInputProps,
} from 'react-native/Libraries/Components/TextInput/TextInput';
import {colors} from '../../../theme/colors';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {TextVariant} from '../../../theme/textVariants';
import {CustomHintText} from '../CustomHintText';
import {CustomText} from '../CustomText';

const theme = createCustomTheme();

type InputType = 'general' | 'password';
type PlaceholderPosition = 'left' | 'center';

interface Props extends TextInputProps {
  testID?: string;
  type?: InputType | undefined;
  value?: string | undefined;
  onChange?: (val?: string) => void;
  placeholder?: string;
  isPasswordVisible?: boolean;
  setIsPasswordVisible?: () => void;
  containerStyle?: StyleProp<ViewStyle> | undefined;
  placeholderPosition?: PlaceholderPosition | undefined;
  onBlur?: () => void | undefined;
  error?: GlobalError | undefined;
  hasBorderBottom?: boolean;
  textVariant?: TextVariant;
  inputStyle?: StyleProp<ViewStyle> | undefined;
  label?: string;
  inputBackgroundColor?: string;
  containerMarginHorizontal?: number;
  maxLength?: number | undefined;
  setRef?: (ref: TextInput | null) => void | undefined;
  keyboardType?: KeyboardTypeOptions | undefined;
  inputDisable?: boolean;
  onFocus?: () => void | null;
  onPressIcon?: () => void | null;
  inputContainerStyle?: ViewStyle;
}

export default function CustomTextInput(props: Props) {
  const {
    testID = undefined,
    type = 'general',
    containerStyle = {},
    placeholderPosition = 'left',
    onBlur = () => {},
    error = undefined,
    hasBorderBottom = false,
    textVariant = 'input',
    label = undefined,
    inputStyle,
    onFocus,
    value,
    onChange,
    inputContainerStyle,
    secureTextEntry,
    ...rest
  } = props;

  const [visible, setVisible] = useState<boolean>(secureTextEntry);

  const onPressIcon = () => {
    rest?.onPressIcon ? onPressIcon() : secureTextEntry && setVisible(!visible);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <CustomText
          text={label}
          variant="label"
          textColor={colors.darkGreen}
          style={styles.label}
        />
      )}
      <View style={[styles.inputContainer, inputContainerStyle]}>
        <View style={{flex: 1}}>
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholderTextColor={colors.gray73}
            style={[styles.input, inputStyle, {textAlign: placeholderPosition}]}
            secureTextEntry={visible}
            {...rest}
          />
        </View>
        {secureTextEntry && (
          <TouchableOpacity style={styles.iconContainer} onPress={onPressIcon}>
            <IonIcons
              name={!visible ? 'eye-off' : 'eye'}
              disabled
              size={scale(20)}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <CustomHintText message={error?.message || ''} />}
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
  container: {
    marginHorizontal: scale(27),
    marginVertical: vs(20),
    height: ms(43),
  },
  label: {
    marginBottom: scale(5),
  },
  inputContainer: {
    minHeight: vs(40),
    backgroundColor: colors.inputBackgroundColor,
    borderWidth: 1,
    borderColor: colors.gray73,
    borderRadius: scale(7.5),
    width: '100%',
    flex: 1,
    flexDirection: 'row',
  },
  input: {
    paddingHorizontal: scale(9),
    flexGrow: 1,
    color: colors.darkGreen,
    fontWeight: '500',
    fontSize: moderateScale(15),
  },
  eyeIcon: {
    padding: scale(3.8),
    marginEnd: scale(7.5),
  },
  iconContainer: {
    flex: 0.16,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
});
interface Styles {
  container: ViewStyle;
  inputContainer: ViewStyle;
  iconContainer: ViewStyle;
  input: TextStyle;
  eyeIcon: TextStyle;
  label: TextStyle;
}
