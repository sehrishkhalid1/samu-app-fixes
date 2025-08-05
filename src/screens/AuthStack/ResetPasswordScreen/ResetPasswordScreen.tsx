import {yupResolver} from '@hookform/resolvers/yup';
import React, {useState} from 'react';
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
import {scale} from 'react-native-size-matters';
import * as yup from 'yup';
import {resetPasswordAPI} from '../../../api/resetPasswordAPI';
import {CustomButton} from '../../../components/shared/CustomButton';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomTextInput} from '../../../components/shared/CustomInputText';
import {CustomText} from '../../../components/shared/CustomText';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {colors} from '../../../theme/colors';
import {createCustomTheme} from '../../../theme/createCustomTheme';

interface FormValues {
  password: string;
  confirmationPassword: string;
}

const theme = createCustomTheme();

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  keyboardAvoidingView: ViewStyle;
  scrollViewContentContainer: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  inputsLabel: TextStyle;
  continueButton: ViewStyle;
  emailInput: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {},
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollViewContentContainer: {
    flexGrow: 1,
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    color: colors.darkGreen,
    width: 270,
    marginTop: 12,
  },
  emailInput: {
    marginTop: scale(15),
  },
  subtitle: {
    alignSelf: 'center',
    textAlign: 'center',
    color: colors.dark,
    marginTop: 12,
  },
  inputsLabel: {
    alignSelf: 'center',
    textAlign: 'center',
    color: colors.darkGreen,
    marginTop: scale(42.8),
  },
  continueButton: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState<string>('');
  const [confirmationPassword, setConfirmPassword] = useState<string>('');

  const validationSchema = yup.object<FormValues>().shape({
    password: yup.string().required('Please enter your password'),
    confirmationPassword: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match'),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      password,
      confirmationPassword,
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await resetPasswordAPI(
        data.password,
        data.confirmationPassword,
      );
      const json = await response.json();
      if (
        'status' in response &&
        response.status >= 200 &&
        response.status < 300
      ) {
        showToast('success', json.message, 'The password has been changed');
      } else {
        showToast('error', json.message, 'An error has occurred');
      }
    } catch (error) {
      showToast('error', error?.message || 'Error', 'An error has occurred');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="STEP 3" />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.select<
          'height' | 'position' | 'padding' | undefined
        >({
          ios: 'padding',
          android: undefined,
        })}
        keyboardVerticalOffset={0}>
        <ScrollView contentContainerStyle={styles.scrollViewContentContainer}>
          <CustomText
            text="RESET PASSWORD"
            variant="h1"
            style={styles.title}
            numberOfLines={2}
          />
          <CustomText
            text="Enter the Password"
            variant="label"
            style={styles.inputsLabel}
          />
          <View>
            <Controller
              control={control}
              name="password"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <CustomTextInput
                    value={value}
                    onChange={val => {
                      onChange(val);
                      setPassword(val);
                    }}
                    placeholder="Enter the password"
                    containerStyle={styles.emailInput}
                    onBlur={onBlur}
                    error={errors?.password}
                    placeholderPosition="center"
                  />
                );
              }}
            />
          </View>
          <CustomText
            text="Confirm the Password"
            variant="label"
            style={[styles.inputsLabel, {marginTop: scale(15)}]}
          />
          <View>
            <Controller
              control={control}
              name="confirmationPassword"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <CustomTextInput
                    value={value}
                    onChange={val => {
                      onChange(val);
                      setConfirmPassword(val);
                    }}
                    placeholder="Confirm the password"
                    containerStyle={styles.emailInput}
                    onBlur={onBlur}
                    error={errors?.confirmationPassword}
                    placeholderPosition="center"
                  />
                );
              }}
            />
          </View>
        </ScrollView>
        <CustomButton
          onPress={handleSubmit(onSubmit)}
          text="Continue"
          containerStyle={styles.continueButton}
          active
          hasBackView
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
