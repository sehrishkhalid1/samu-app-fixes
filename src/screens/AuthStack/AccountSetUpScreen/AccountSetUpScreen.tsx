import React, {useCallback} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import {Controller, useForm} from 'react-hook-form';
import {CustomButton} from '../../../components/shared/CustomButton';
import {colors} from '../../../theme/colors';
import {CustomTextInput} from '../../../components/shared/CustomInputText';
import {useDispatch, useSelector} from 'react-redux';
import {selectCreateAccountForm} from '../../../redux/user/selectors';
import {setCreateAccountForm} from '../../../redux/user/slice';
import {SIGN_UP_REQUEST} from '../../../redux/user/constants';
import {scale, vs} from 'react-native-size-matters';

interface FormValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  confirmationPassword: string;
}

interface Styles {
  container: ViewStyle;
  keyboardAvoidingView: ViewStyle;
  scrollViewContentContainer: ViewStyle;
  title: TextStyle;
  continueButton: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollViewContentContainer: {
    flexGrow: 1,
    paddingBottom: vs(15),
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 24,
    color: colors.darkGreen,
    width: scale(180),
  },
  continueButton: {
    flex: 1,
    paddingHorizontal: scale(30),
    paddingVertical: vs(25),
  },
});

export default function AccountSetUpScreen() {
  const {firstName, lastName, phone, email, password, confirmationPassword} =
    useSelector(selectCreateAccountForm);
  const dispatchStore = useDispatch();

  const validationSchema = yup.object<FormValues>().shape({
    firstName: yup.string().required('Please enter your first name'),
    lastName: yup.string().required('Please enter your last name'),
    phone: yup.string().required('Please enter your phone number'),
    email: yup
      .string()
      .required('Please enter your email')
      .email('Please enter a valid email'),
    password: yup
      .string()
      .required('Please enter your password')
      .min(8, 'Password is too short - should be 8 chars minimum.'),
    confirmationPassword: yup
      .string()
      .oneOf([yup.ref('password'), undefined], 'Passwords must match')
      .required('Required'),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      firstName,
      lastName,
      phone,
      email,
      password,
      confirmationPassword,
    },
  });

  const onSubmit = () => {
    dispatchStore({type: SIGN_UP_REQUEST});
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        title="STEP 1"
        titleColor={colors.darkGreen}
        containerBackgroundColor={colors.white}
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
          showsVerticalScrollIndicator={false}>
          <CustomText
            text="SET UP ACCOUNT"
            variant="h1"
            style={styles.title}
            numberOfLines={2}
          />
          <Controller
            control={control}
            name="firstName"
            render={({field: {onChange, onBlur, value}}) => {
              return (
                <CustomTextInput
                  value={value}
                  onChange={val => {
                    onChange(val);
                    dispatchStore(setCreateAccountForm({firstName: val}));
                  }}
                  placeholder="Enter your first name"
                  onBlur={onBlur}
                  error={errors?.firstName}
                  label="First Name"
                />
              );
            }}
          />
          <Controller
            control={control}
            name="lastName"
            render={({field: {onChange, onBlur, value}}) => {
              return (
                <CustomTextInput
                  value={value}
                  onChange={val => {
                    onChange(val);
                    dispatchStore(setCreateAccountForm({lastName: val}));
                  }}
                  placeholder="Enter your last name"
                  onBlur={onBlur}
                  error={errors?.lastName}
                  label="Last Name"
                  inputBackgroundColor={colors.inputBackgroundColor}
                />
              );
            }}
          />
          <Controller
            control={control}
            name="phone"
            render={({field: {onChange, onBlur, value}}) => {
              return (
                <CustomTextInput
                  value={value}
                  onChange={val => {
                    onChange(val);
                    dispatchStore(setCreateAccountForm({phone: val}));
                  }}
                  placeholder="Enter your phone number"
                  onBlur={onBlur}
                  error={errors?.phone}
                  maxLength={15}
                  label="Phone Number"
                  inputBackgroundColor={colors.inputBackgroundColor}
                />
              );
            }}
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
                  onBlur={onBlur}
                  error={errors?.email}
                  label="Email Address"
                  inputBackgroundColor={colors.inputBackgroundColor}
                />
              );
            }}
          />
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
                  placeholder="Enter your Password"
                  onBlur={onBlur}
                  error={errors?.password}
                  label="Your Password"
                  secureTextEntry
                  inputBackgroundColor={colors.inputBackgroundColor}
                />
              );
            }}
          />
          <Controller
            control={control}
            name="confirmationPassword"
            render={({field: {onChange, onBlur, value}}) => {
              return (
                <CustomTextInput
                  value={value}
                  onChange={val => {
                    onChange(val);
                    dispatchStore(
                      setCreateAccountForm({confirmationPassword: val}),
                    );
                  }}
                  secureTextEntry
                  placeholder="Repeat Password"
                  onBlur={onBlur}
                  error={errors?.confirmationPassword}
                  label="Repeat Password"
                  inputBackgroundColor={colors.inputBackgroundColor}
                />
              );
            }}
          />
        </ScrollView>
        <CustomButton
          onPress={handleSubmit(onSubmit)}
          text="Continue"
          containerStyle={styles.continueButton}
          active={isValid}
          hasBackView
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
