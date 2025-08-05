import {yupResolver} from '@hookform/resolvers/yup';
import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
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
import {useDispatch} from 'react-redux';
import * as yup from 'yup';
import {CustomButton} from '../../../components/shared/CustomButton';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomTextInput} from '../../../components/shared/CustomInputText';
import {CustomText} from '../../../components/shared/CustomText';
import {setCreateAccountForm, setUser} from '../../../redux/user/slice';
import {phoneNumberVerificationScreenPushAction} from '../../../routes/navigationActionCreators';
import {RootStackNavigation} from '../../../routes/RootStack';
import {colors} from '../../../theme/colors';

interface FormValues {
  phone: string;
}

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

export default function PhoneNumberInputScreen() {
  const [phone, setPhone] = useState<string>('');
  const dispatchStore = useDispatch();
  const navigation = useNavigation<RootStackNavigation>();

  const validationSchema = yup.object<FormValues>().shape({
    phone: yup
      .string()
      .required('Please enter your phone')
      .test('phone', 'Phone Number is not valid', value => {
        return validatePhone(value);
      }),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      phone,
    },
  });

  useEffect(() => {
    if (validatePhone(phone)) {
      dispatchStore(setCreateAccountForm({phone: phone, email: ''}));
      return;
    }
    dispatchStore(setCreateAccountForm({phone: '', email: ''}));
  }, [phone]);

  const onSubmit = () => {
    dispatchStore(
      setUser({
        resetPasswordRequested: true,
      }),
    );
    navigation.dispatch(phoneNumberVerificationScreenPushAction());
  };

  function validatePhone(phoneNumber: string | undefined) {
    const phoneRegExp =
      /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
    return yup
      .string()
      .matches(phoneRegExp, 'Phone number is not valid')
      .isValidSync(phoneNumber);
  }

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="STEP 1" startButtonIconType={'circular-back'} />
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
            text="Enter the Phone Number"
            variant="label"
            style={styles.inputsLabel}
          />
          <View>
            <Controller
              control={control}
              name="phone"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <CustomTextInput
                    value={value}
                    onChange={val => {
                      onChange(val);
                      setPhone(val);
                    }}
                    placeholder="Enter the Phone Number"
                    containerStyle={styles.emailInput}
                    onBlur={onBlur}
                    error={errors?.phone}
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
