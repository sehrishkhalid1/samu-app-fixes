import React, {useEffect, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {Controller, useForm} from 'react-hook-form';
import {useDispatch, useSelector} from 'react-redux';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {colors} from '../../../theme/colors';
import {CustomButton} from 'src/components/shared/CustomButton';
import {CustomTextInput} from 'src/components/shared/CustomInputText';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import {CustomModal} from 'src/components/shared/CustomModal';
import CaretSVG from 'assets/svg/CaretSVG';
import {selectCreateAccountForm} from 'src/redux/user/selectors';
import {setCreateAccountForm} from 'src/redux/user/slice';
import {DELETE_ACCOUNT} from 'src/redux/user/constants';
import {RootStackNavigation} from 'src/routes/RootStack';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {Route} from '../../../routes/Route';
import {getOwnAccountAPI} from '../../../api/getOwnAccountAPI';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {changePasswordScreenPushAction} from 'src/routes/navigationActionCreators';
import {scale} from 'react-native-size-matters';

interface FormValues {
  name: string;
  phone: string;
  email: string;
}

const theme = createCustomTheme();

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  mainContainer: ViewStyle;
  title: TextStyle;
  label: TextStyle;
  saveButton: ViewStyle;
  inputContainerStyle: ViewStyle;
  item: ViewStyle;
  inputStyle: ViewStyle;
  footerContainer: ViewStyle;
  linkGroup: ViewStyle;
  linkItem: ViewStyle;
  lastItem: ViewStyle;
  modalContainer: ViewStyle;
  modalBody: ViewStyle;
  modalTitle: TextStyle;
  modalText: TextStyle;
  modalButton: ViewStyle;
  cancelButton: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.primaryGreen,
    marginBottom: -40,
    position: 'relative',
  },
  header: {},
  mainContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing.l,
    backgroundColor: colors.white,
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 32,
    color: colors.darkGreen,
    marginTop: 10,
  },
  saveButton: {
    width: '100%',
    marginHorizontal: 0,
    flex: 1,
    paddingHorizontal: theme.spacing.l,
    textAlign: 'center',
    paddingVertical: theme.spacing.l,
  },
  label: {
    fontSize: 16,
    color: colors.darkGreen,
    letterSpacing: 0,
  },
  inputContainerStyle: {
    width: '100%',
    marginLeft: 0,
    marginTop: 5,
  },
  item: {
    marginTop: 10,
  },
  inputStyle: {
    paddingLeft: 10,
    backgroundColor: '#F8F9FB',
    borderWidth: 1,
    borderColor: `${colors.black}10`,
    color: `${colors.darkGreen}`,
  },
  linkGroup: {
    paddingHorizontal: theme.spacing.l,
  },
  linkItem: {
    paddingVertical: scale(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.grey,
  },
  footerContainer: {
    backgroundColor: colors.white,
  },
  lastItem: {},
  modalContainer: {
    width: '100%',
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalBody: {
    backgroundColor: colors.white,
    borderTopLeftRadius: theme.spacing.l,
    borderTopRightRadius: theme.spacing.l,
    padding: theme.spacing.l,
    paddingBottom: scale(42.8),
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'center',
    marginTop: scale(15),
  },
  modalButton: {
    lineHeight: 0,
    flex: 1,
  },
  cancelButton: {
    shadowColor: colors.dark,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
});

export default function MyDetailsScreen() {
  const dispatchStore = useDispatch();
  const {firstName, lastName, email, phone} = useSelector(
    selectCreateAccountForm,
  );

  const [name, setName] = useState<string>(`${firstName} ${lastName}`);
  const [visible, setVisible] = useState<boolean>(false);

  const navigation = useNavigation<RootStackNavigation>();

  const deleteAccount = () => {
    setVisible(true);
  };

  const validationSchema = yup.object<FormValues>().shape({
    name: yup.string().required('Please enter your full name'),

    phone: yup.string().required('Please enter your phone'),

    email: yup
      .string()
      .email('Please enter valid email')
      .required('Please enter your email'),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
    },
  });

  useEffect(() => {
    async function handler() {
      let json;
      try {
        const response = await getOwnAccountAPI();
        json = await response.json();
        console.log(json);
      } catch (e) {
        console.error(e);
        showToast('error', 'Error', 'An error has occurred');
      }
      dispatchStore(
        setCreateAccountForm({
          firstName: json?.firstName || '',
          lastName: json?.lastName || '',
          email: json?.email || '',
          phone: json?.phone || '',
        }),
      );
    }

    handler();
  }, [dispatchStore]);

  useEffect(() => {
    reset({
      email: email,
      name: firstName || lastName ? `${firstName} ${lastName}` : '',
      phone: phone,
    });
  }, [email, firstName, lastName, phone, reset]);

  const continueAddress = () => {};

  const handleDeleteAccount = () => {
    dispatchStore({type: DELETE_ACCOUNT});
    setVisible(false);
    setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 1,
          routes: [
            {
              name: Route.OnboardingScreen,
            },
            {
              name: Route.AuthStack,
            },
          ],
        }),
      );
    }, 400);
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <CustomHeader
          title="MY DETAILS"
          titleColor={colors.white}
          containerBackgroundColor={colors.primaryGreen}
          startButtonIconType="back"
        />
        <View style={styles.mainContainer}>
          <ScrollView>
            <Controller
              control={control}
              name="name"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <View style={styles.item}>
                    <CustomText
                      variant="label"
                      text="Name"
                      textColor={colors.darkGreen}
                    />
                    <CustomTextInput
                      value={value}
                      onChange={(val: any) => {
                        onChange(val);
                        setName(val);
                      }}
                      placeholder="Full Name"
                      containerStyle={styles.inputContainerStyle}
                      onBlur={onBlur}
                      error={errors?.name}
                      placeholderPosition="left"
                      textVariant="input"
                      inputProps={{
                        textContentType: 'name',
                        autoComplete: 'name',
                      }}
                    />
                  </View>
                );
              }}
            />
            <Controller
              control={control}
              name="phone"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <View style={styles.item}>
                    <CustomText
                      variant="label"
                      text="Phone Number"
                      textColor={colors.darkGreen}
                    />
                    <CustomTextInput
                      value={value}
                      onChange={(val: any) => {
                        onChange(val);
                        dispatchStore(setCreateAccountForm({phone: val}));
                      }}
                      placeholder="Phone Number"
                      containerStyle={styles.inputContainerStyle}
                      onBlur={onBlur}
                      error={errors?.phone}
                      placeholderPosition="left"
                      textVariant="input"
                      inputProps={{
                        textContentType: 'telephoneNumber',
                        autoComplete: 'tel',
                      }}
                    />
                  </View>
                );
              }}
            />
            <Controller
              control={control}
              name="email"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <View style={styles.item}>
                    <CustomText
                      variant="label"
                      text="Email"
                      textColor={colors.darkGreen}
                    />
                    <CustomTextInput
                      value={value}
                      onChange={(val: any) => {
                        onChange(val);
                        dispatchStore(setCreateAccountForm({email: val}));
                      }}
                      placeholder="Email"
                      containerStyle={styles.inputContainerStyle}
                      onBlur={onBlur}
                      error={errors?.email}
                      placeholderPosition="left"
                      textVariant="input"
                      inputProps={{
                        textContentType: 'emailAddress',
                        autoComplete: 'email',
                      }}
                    />
                  </View>
                );
              }}
            />
          </ScrollView>
        </View>
        <View style={styles.footerContainer}>
          <View style={styles.linkGroup}>
            <CustomTouchableSVG
              containerStyle={styles.linkItem}
              onPress={() =>
                navigation.dispatch(changePasswordScreenPushAction())
              }>
              <CustomText
                variant="text"
                text="Change Password"
                textColor={colors.primaryGreen}
              />
              <CaretSVG />
            </CustomTouchableSVG>
          </View>
          <View style={[styles.linkGroup, styles.lastItem]}>
            <CustomTouchableSVG
              containerStyle={styles.linkItem}
              onPress={deleteAccount}>
              <CustomText
                variant="text"
                text="Delete Account"
                textColor={colors.primaryGreen}
              />
              <CaretSVG />
            </CustomTouchableSVG>
          </View>
          <CustomButton
            text="Save Changes"
            onPress={continueAddress}
            containerStyle={styles.saveButton}
            hasBackView
          />
        </View>
      </SafeAreaView>

      <CustomModal
        isVisible={visible}
        onBackdropPress={() => setVisible(false)}
        title="Do you really want to delete your account?"
        onCancel={() => setVisible(false)}
        onOk={handleDeleteAccount}>
        <CustomText
          variant="text"
          text="Lorem ipsum dolor sit amet consectetur. Consequat sollicitudin faucibus amet duis cras varius. Venenatis interdum porta."
          style={styles.modalText}
        />
      </CustomModal>
    </>
  );
}
