import {yupResolver} from '@hookform/resolvers/yup';
import {useNavigation} from '@react-navigation/native';
import AppleButtonSVG from 'assets/svg/AppleButtonSVG';
import GoogleButtonSVG from 'assets/svg/GoogleButtonSVG';
import React, {useCallback, useEffect, useState} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';
import * as yup from 'yup';
import {CustomButton} from '../../../components/shared/CustomButton';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomTextInput} from '../../../components/shared/CustomInputText';
import {CustomLink} from '../../../components/shared/CustomLink';
import {CustomText} from '../../../components/shared/CustomText';
import {CustomTouchableSVG} from '../../../components/shared/CustomTouchableSVG';
import {LOGIN_REQUEST} from '../../../redux/user/constants';
import {AuthenticationType} from '../../../redux/user/initialState';
import {setCreateAccountForm, setUser} from '../../../redux/user/slice';
import {AuthStackNavigation} from '../../../routes/AuthStack';
import {RootStackParamList} from '../../../routes/RootStack';
import {Route} from '../../../routes/Route';
import {colors} from '../../../theme/colors';
import { createCustomTheme } from 'src/theme/createCustomTheme';

interface FormValues {
  emailOrPhone: string;
  password: string;
}

interface Styles {
  container: ViewStyle;
  keyboardAvoidingView: ViewStyle;
  scrollViewContentContainer: ViewStyle;
  title: TextStyle;
  emailOrPhoneInput: ViewStyle;
  passwordInput: ViewStyle;
  orText: TextStyle;
  googleButton: ViewStyle;
  appleButton: ViewStyle;
  continueWithEmailOrPhoneButton: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.grey,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollViewContentContainer: {
    flexGrow: 1,
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: moderateScale(22),
    color: colors.darkGreen,
    marginTop: vs(48),
    width: scale(180),
  },
  emailOrPhoneInput: {
    marginTop: vs(14),
  },
  passwordInput: {
    marginTop: -vs(7),
  },
  orText: {
    alignSelf: 'center',
    marginTop: vs(20),
  },
  googleButton: {
    marginTop: vs(20),
  },
  appleButton: {
    marginTop: vs(13),
  },
  continueWithEmailOrPhoneButton: {
    marginTop: -vs(7),
  },
});

export default function LoginScreen() {
  const [emailOrPhone, setEmailOrPhone] = useState<string>('');
  const navigation = useNavigation<AuthStackNavigation>();
  const dispatchStore = useDispatch();

  useEffect(() => {
    if (validatePhone(emailOrPhone)) {
      dispatchStore(setCreateAccountForm({phone: emailOrPhone, email: ''}));
      return;
    }
    if (validateEmail(emailOrPhone)) {
      dispatchStore(setCreateAccountForm({phone: '', email: emailOrPhone}));
      return;
    }
    dispatchStore(setCreateAccountForm({phone: '', email: ''}));
  }, [emailOrPhone]);

  function validateEmail(email: string | undefined) {
    return yup.string().email('Please enter a valid email').isValidSync(email);
  }

  function validatePhone(phone: string | undefined) {
    const phoneRegExp =
      /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
    return yup
      .string()
      .matches(phoneRegExp, 'Phone number is not valid')
      .isValidSync(phone);
  }

  const validationSchema = yup.object<FormValues>().shape({
    emailOrPhone: yup
      .string()
      .required('Please enter your email/phone')
      .test('emailOrPhone', 'Email/Phone is not valid', value => {
        return validateEmail(value) || validatePhone(value);
      }),
    password: yup.string().optional(),
    // .required('Please enter your password')
    // .min(8, 'Password is too short - should be 8 chars minimum.')
    // .when('emailOrPhone', (values, schema) => {
    //   if (validatePhone(values[0].value())) return schema.optional();
    // }),
    // .test('validWhenEmail', (value, context) =>
    //   validateEmail(context.parent.emailOrPhone),
    // ),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      emailOrPhone,
      password: '',
    },
  });

  const getGoogleIcon = useCallback(
    () => (
      <CustomTouchableSVG onPress={() => {}}>
        <GoogleButtonSVG />
      </CustomTouchableSVG>
    ),
    [],
  );

  const getAppleIcon = useCallback(
    () => (
      <CustomTouchableSVG onPress={() => {}}>
        <AppleButtonSVG />
      </CustomTouchableSVG>
    ),
    [],
  );

  const onSubmit = () => {
    dispatchStore(
      setUser({
        authenticationType: validatePhone(emailOrPhone)
          ? AuthenticationType.PhoneLogin
          : AuthenticationType.EmailLogin,
      }),
    );
    dispatchStore({type: LOGIN_REQUEST});
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        title="LOGIN"
        titleColor={colors.darkGreen}
        containerBackgroundColor={colors.grey}
        startButtonIconType="circular-back"
      />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.select<
          'height' | 'position' | 'padding' | undefined
        >({
          ios: 'padding',
          android: undefined,
        })}
        keyboardVerticalOffset={0}>
        <ScrollView
          contentContainerStyle={styles.scrollViewContentContainer}
          bounces={false}
          showsVerticalScrollIndicator={false}>
          <CustomText
            text="LOGIN TO YOUR ACCOUNT"
            variant="h1"
            style={styles.title}
            numberOfLines={2}
          />
          <Controller
            control={control}
            name="emailOrPhone"
            render={({field: {onChange, onBlur, value}}) => {
              return (
                <CustomTextInput
                  value={value}
                  onChange={val => {
                    onChange(val);
                    setEmailOrPhone(val);
                  }}
                  placeholder="Enter your Email/Phone"
                  containerStyle={styles.emailOrPhoneInput}
                  onBlur={onBlur}
                  keyboardType="email-address"
                  error={errors?.emailOrPhone}
                  placeholderPosition="center"
                  autoCapitalize="none"
                />
              );
            }}
          />
          {!validatePhone(emailOrPhone) ? (
            <Controller
              control={control}
              name="password"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <CustomTextInput
                    value={value}
                    onChange={val => {
                      onChange(val);
                      dispatchStore(setCreateAccountForm({password: val}));
                    }}
                    secureTextEntry
                    placeholder="Enter your Password"
                    containerStyle={styles.passwordInput}
                    onBlur={onBlur}
                    error={errors?.password}
                    inputBackgroundColor={colors.inputBackgroundColor}
                    placeholderPosition="center"
                  />
                );
              }}
            />
          ) : null}

          <CustomButton
            onPress={handleSubmit(onSubmit)}
            text="Continue with Email/Phone"
            containerStyle={styles.continueWithEmailOrPhoneButton}
            active={isValid}
            touchableBackgroundColor={colors.darkGreen}
          />
          <CustomLink
            text="-Forgot Password-"
            type="link2"
            style={styles.orText}
            onPress={() =>
              navigation.navigate(Route.PhoneVerificationStack, {
                screen: Route.PhoneNumberInputScreen,
              })
            }
          />
          <CustomText
            text="or"
            variant="text"
            style={[styles.orText, {marginTop: scale(7.5)}]}
          />
          <CustomButton
            onPress={() => {}}
            text="Login with Google"
            touchableBackgroundColor={colors.white}
            textColor={colors.black}
            containerStyle={styles.googleButton}
            IconComponent={getGoogleIcon()}
            active
          />
          <CustomButton
            onPress={() => {}}
            text="Login with Apple"
            touchableBackgroundColor={colors.black}
            textColor={colors.white}
            containerStyle={styles.appleButton}
            IconComponent={getAppleIcon()}
            active
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
