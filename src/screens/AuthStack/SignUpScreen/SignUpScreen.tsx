import {yupResolver} from '@hookform/resolvers/yup';
import {useNavigation} from '@react-navigation/native';
import AppleButtonSVG from 'assets/svg/AppleButtonSVG';
import GoogleButtonSVG from 'assets/svg/GoogleButtonSVG';
import React, {useCallback} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {useDispatch, useSelector} from 'react-redux';
import * as yup from 'yup';
import {testIDs} from '../../../assets/testIDs';
import {CustomButton} from '../../../components/shared/CustomButton';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomTextInput} from '../../../components/shared/CustomInputText';
import {CustomLink} from '../../../components/shared/CustomLink';
import {CustomText} from '../../../components/shared/CustomText';
import {CustomTouchableSVG} from '../../../components/shared/CustomTouchableSVG';
import {selectCreateAccountForm} from '../../../redux/user/selectors';
import {setCreateAccountForm} from '../../../redux/user/slice';
import {AuthStackNavigation} from '../../../routes/AuthStack';
import {
  accountSetUpScreenPushAction,
  loginScreenPushAction,
} from '../../../routes/navigationActionCreators';
import {colors} from '../../../theme/colors';
import {useReduxSelector} from 'src/redux';

interface FormValues {
  email: string;
}

interface Styles {
  container: ViewStyle;
  keyboardAvoidingView: ViewStyle;
  scrollViewContentContainer: ViewStyle;
  title: TextStyle;
  emailInput: ViewStyle;
  continueWithEmailButton: ViewStyle;
  orText: TextStyle;
  googleButton: ViewStyle;
  appleButton: ViewStyle;
  otherOptions: ViewStyle;
  loginNowRow: ViewStyle;
  loginNowLabel: TextStyle;
  loginNow: TextStyle;
  continueAsGuest: TextStyle;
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
    fontSize: moderateScale(22.5), //24
    color: colors.darkGreen,
    marginTop: vs(80),
  },
  emailInput: {
    marginTop: vs(14),
  },
  continueWithEmailButton: {
    marginTop: -vs(7),
  },
  orText: {
    alignSelf: 'center',
    marginTop: vs(21),
  },
  googleButton: {
    marginTop: vs(21),
  },
  appleButton: {
    marginTop: vs(13),
  },
  otherOptions: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  loginNowRow: {
    marginTop: vs(6.5),
    marginBottom: vs(14),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginNowLabel: {
    alignSelf: 'center',
  },
  loginNow: {
    marginStart: scale(3.8),
  },
  continueAsGuest: {
    alignSelf: 'center',
  },
});

export default function SignUpScreen() {
  const {email} = useSelector(selectCreateAccountForm);
  const isOnboard = useReduxSelector(store => store.settings.isOnBoard);

  const dispatchStore = useDispatch();

  const navigation = useNavigation<AuthStackNavigation>();

  const validationSchema = yup.object<FormValues>().shape({
    email: yup
      .string()
      .required('Please enter your email')
      .email('Please enter a valid email'),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      email,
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

  const onNavigateToAccountSetUpScreen = useCallback(() => {
    navigation.dispatch(accountSetUpScreenPushAction());
  }, [navigation]);

  const onLoginNowPress = useCallback(() => {
    navigation.dispatch(loginScreenPushAction());
  }, [navigation]);

  const onContinueAsGuestPress = useCallback(() => {
    // navigation.dispatch(locationScreenPushAction());
    dispatchStore(setCreateAccountForm({isGuest: true}));
  }, [navigation]);

  const onSubmit = () => {
    onNavigateToAccountSetUpScreen();
  };

  return (
    <SafeAreaView style={styles.container} testID={testIDs.signUpScreen.id}>
      <CustomHeader
        title="SIGNUP"
        titleColor={colors.darkGreen}
        containerBackgroundColor={colors.grey}
        startButtonIconType={isOnboard ? 'none' : 'circular-back'}
        cgb={navigation.canGoBack()}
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
          bounces={false}>
          <CustomText
            text="JOIN SAMU TODAY"
            variant="h1"
            style={styles.title}
          />
          <Controller
            control={control}
            name="email"
            render={({field: {onChange, onBlur, value}}) => {
              return (
                <CustomTextInput
                  value={value}
                  onChange={val => {
                    onChange(val);
                    dispatchStore(setCreateAccountForm({email: val}));
                  }}
                  placeholder="Enter your Email"
                  containerStyle={styles.emailInput}
                  onBlur={onBlur}
                  error={errors?.email}
                  placeholderPosition="center"
                  keyboardType="email-address"
                  autoComplete="email"
                  autoCapitalize="none"
                />
              );
            }}
          />
          <CustomButton
            onPress={handleSubmit(onSubmit)}
            text="Continue with Email"
            containerStyle={styles.continueWithEmailButton}
            active={isValid}
            touchableBackgroundColor={colors.darkGreen}
          />
          <CustomText text="or" variant="text" style={styles.orText} />
          <CustomButton
            onPress={() => {}}
            text="Continue with Google"
            touchableBackgroundColor={colors.white}
            textColor={colors.black}
            containerStyle={styles.googleButton}
            IconComponent={getGoogleIcon()}
            active
          />
          <CustomButton
            onPress={() => {}}
            text="Continue with Apple"
            touchableBackgroundColor={colors.black}
            textColor={colors.white}
            containerStyle={styles.appleButton}
            IconComponent={getAppleIcon()}
            active
          />
          <View style={styles.otherOptions}>
            <View style={styles.loginNowRow}>
              <CustomText
                text="Already got an account?"
                variant="text"
                style={styles.loginNowLabel}
              />
              <CustomLink
                onPress={onLoginNowPress}
                text="Login"
                type="link2"
                style={styles.loginNow}
              />
              <CustomText
                text=" | "
                variant="text"
                style={styles.continueAsGuest}
              />
              <CustomLink
                onPress={onContinueAsGuestPress}
                text="Skip for Now"
                type="link2"
                style={styles.continueAsGuest}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
