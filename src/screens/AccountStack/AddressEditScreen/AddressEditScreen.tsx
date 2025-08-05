import React, {useCallback, useEffect, useState} from 'react';
import {ScrollView, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import * as yup from 'yup';
import {yupResolver} from '@hookform/resolvers/yup';
import {Controller, useForm} from 'react-hook-form';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import {colors} from '../../../theme/colors';
import {CustomButton} from 'src/components/shared/CustomButton';
import {CustomTextInput} from 'src/components/shared/CustomInputText';
import {createCustomTheme} from 'src/theme/createCustomTheme';
import {CustomModal} from 'src/components/shared/CustomModal';
import {CustomStatusBar} from 'src/components/shared/CustomStatusBar';
import {useDispatch, useSelector} from 'react-redux';
import {
  selectDeleteDone,
  selectUpdateDone,
  selectUserAddressById,
} from '../../../redux/user/selectors';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  AccountStackNavigation,
  AccountStackRouteProps,
} from '../../../routes/AccountStack';
import {Route} from '../../../routes/Route';
import {
  DELETE_ADDRESS_REQUEST,
  UPDATE_ADDRESS_REQUEST,
} from '../../../redux/user/constants';
import {setUser, setUserAddress} from '../../../redux/user/slice';
import {moderateScale, scale, vs} from 'react-native-size-matters';

interface FormValues {
  street: string;
  unit: string;
  province: string;
  city: string;
  zip: string;
  country: string;
}

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  mainContainer: ViewStyle;
  title: TextStyle;
  label: TextStyle;
  continueButton: ViewStyle;
  bottomView: ViewStyle;
  inputContainerStyle: ViewStyle;
  item: ViewStyle;
  inputStyle: ViewStyle;
  modalText: ViewStyle;
}

const theme = createCustomTheme();

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {},
  mainContainer: {
    flex: 1,
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    marginTop: vs(8),
  },
  continueButton: {
    flexGrow: 1,
    textAlign: 'center',
    alignSelf: 'center',
    padding: 0,
    margin: 0,
  },
  bottomView: {
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: `${colors.dark}20`,
    paddingVertical: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    color: colors.darkGreen,
    letterSpacing: 0,
  },
  inputContainerStyle: {
    width: '100%',
    marginLeft: 0,
    marginTop: vs(4),
  },
  item: {
    marginTop: vs(8),
    position: 'relative',
  },
  inputStyle: {
    minHeight: vs(40),
    backgroundColor: colors.inputBackgroundColor,
    borderWidth: 1,
    borderColor: colors.gray73,
    borderRadius: scale(7.5),
    color: colors.darkGreen,
    fontWeight: '500',
    fontSize: moderateScale(15),
  },
  modalText: {
    textAlign: 'center',
    marginTop: scale(15),
  },
});

export default function AddressEditScreen() {
  const {
    params: {addressId},
  } = useRoute<AccountStackRouteProps<Route.AddressEditScreen>>();

  const dispatchStore = useDispatch();

  const navigation = useNavigation<AccountStackNavigation>();

  const [visible, setVisible] = useState(false);

  const {primary, street, unit, city, zip, country, province} = useSelector(
    state => selectUserAddressById(state, addressId),
  );

  const updateDone = useSelector(selectUpdateDone);

  const deleteDone = useSelector(selectDeleteDone);

  const theme = createCustomTheme();

  const onDeleteAddress = useCallback(() => {
    dispatchStore({
      type: DELETE_ADDRESS_REQUEST,
      payload: {addressId, addressToDeleteIsPrimary: primary},
    });
  }, [addressId, dispatchStore, primary]);

  const validationSchema = yup.object<FormValues>().shape({
    street: yup.string().required('Please enter your address'),
    unit: yup.string().optional(),
    province: yup.string().optional(),
    city: yup.string().optional(),
    zip: yup.string().optional(),
    country: yup.string().optional(),
  });

  const {
    control,
    handleSubmit,
    formState: {errors, isValid},
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver<FormValues>(validationSchema),
    defaultValues: {
      street,
      unit,
      province,
      city,
      zip,
      country,
    },
  });

  const onSubmit = useCallback(() => {
    dispatchStore({
      type: UPDATE_ADDRESS_REQUEST,
      payload: {addressId},
    });
  }, [addressId, dispatchStore]);

  useEffect(() => {
    if (updateDone) {
      dispatchStore(setUser({updateDone: false}));
      navigation.goBack();
    }
  }, [dispatchStore, navigation, updateDone]);

  useEffect(() => {
    if (deleteDone) {
      dispatchStore(setUser({deleteDone: false}));
      navigation.goBack();
    }
  }, [dispatchStore, navigation, deleteDone]);

  return (
    <>
      <View style={styles.container}>
        <CustomStatusBar />
        <CustomHeader
          title="EDIT ADDRESSES"
          titleColor={colors.white}
          containerBackgroundColor={colors.primaryGreen}
          startButtonIconType="back"
        />
        <ScrollView style={styles.mainContainer}>
          <View style={{paddingHorizontal: scale(13), paddingTop: vs(10)}}>
            <View>
              <Controller
                control={control}
                name="street"
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <View style={styles.item}>
                      <CustomText
                        variant="label"
                        text="Address Line 1"
                        textColor={colors.darkGreen}
                      />
                      <CustomTextInput
                        value={value}
                        onChange={(val: any) => {
                          onChange(val);
                          dispatchStore(
                            setUserAddress({_id: addressId, street: val}),
                          );
                        }}
                        placeholder="Enter your Address"
                        containerStyle={styles.inputContainerStyle}
                        onBlur={onBlur}
                        error={errors?.street}
                        placeholderPosition="left"
                      />
                    </View>
                  );
                }}
              />
              <Controller
                control={control}
                name="unit"
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <View style={styles.item}>
                      <CustomText
                        variant="label"
                        text="Address Line 2"
                        textColor={colors.darkGreen}
                      />
                      <CustomTextInput
                        value={value}
                        onChange={(val: any) => {
                          onChange(val);
                          dispatchStore(
                            setUserAddress({_id: addressId, unit: val}),
                          );
                        }}
                        placeholder="Optional"
                        containerStyle={styles.inputContainerStyle}
                        onBlur={onBlur}
                        error={errors?.unit}
                        placeholderPosition="left"
                      />
                    </View>
                  );
                }}
              />
              <Controller
                control={control}
                name="province"
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <View style={styles.item}>
                      <CustomText
                        variant="label"
                        text="Province"
                        textColor={colors.darkGreen}
                      />
                      <CustomTextInput
                        value={value}
                        onChange={(val: any) => {
                          onChange(val);
                          dispatchStore(
                            setUserAddress({_id: addressId, province: val}),
                          );
                        }}
                        placeholder="Optional"
                        containerStyle={styles.inputContainerStyle}
                        onBlur={onBlur}
                        error={errors?.province}
                        placeholderPosition="left"
                      />
                    </View>
                  );
                }}
              />
              <Controller
                control={control}
                name="city"
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <View style={styles.item}>
                      <CustomText
                        variant="label"
                        text="City"
                        textColor={colors.darkGreen}
                      />
                      <CustomTextInput
                        value={value}
                        onChange={(val: any) => {
                          onChange(val);
                          dispatchStore(
                            setUserAddress({_id: addressId, city: val}),
                          );
                        }}
                        placeholder="Optional"
                        containerStyle={styles.inputContainerStyle}
                        onBlur={onBlur}
                        error={errors?.city}
                        placeholderPosition="left"
                      />
                    </View>
                  );
                }}
              />
              <Controller
                control={control}
                name="zip"
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <View style={styles.item}>
                      <CustomText
                        variant="label"
                        text="Postcode"
                        textColor={colors.darkGreen}
                      />
                      <CustomTextInput
                        value={value}
                        onChange={(val: any) => {
                          onChange(val);
                          dispatchStore(
                            setUserAddress({_id: addressId, zip: val}),
                          );
                        }}
                        placeholder="Optional"
                        containerStyle={styles.inputContainerStyle}
                        onBlur={onBlur}
                        error={errors?.zip}
                        placeholderPosition="left"
                      />
                    </View>
                  );
                }}
              />
              <Controller
                control={control}
                name="country"
                render={({field: {onChange, onBlur, value}}) => {
                  return (
                    <View style={styles.item}>
                      <CustomText
                        variant="label"
                        text="Country"
                        textColor={colors.darkGreen}
                      />
                      <CustomTextInput
                        value={value}
                        onChange={(val: any) => {
                          onChange(val);
                          dispatchStore(
                            setUserAddress({_id: addressId, country: val}),
                          );
                        }}
                        placeholder="Optional"
                        containerStyle={styles.inputContainerStyle}
                        onBlur={onBlur}
                        error={errors?.country}
                        placeholderPosition="left"
                      />
                    </View>
                  );
                }}
              />
            </View>
          </View>
          <View
            style={{flexDirection: 'row', flexWrap: 'wrap', paddingTop: 15}}>
            <CustomButton
              text="Save Changes"
              onPress={handleSubmit(onSubmit)}
              containerStyle={styles.continueButton}
            />
            <CustomButton
              text="Remove Address"
              onPress={() => setVisible(true)}
              touchableBackgroundColor={colors.red300}
              containerStyle={[styles.continueButton, {marginTop: 15}]}
            />
          </View>
        </ScrollView>
      </View>
      <CustomModal
        isVisible={visible}
        onBackdropPress={() => setVisible(false)}
        title="Do you really want to remove this address?"
        onCancel={() => setVisible(false)}
        onOk={onDeleteAddress}>
        <CustomText
          variant="text"
          text="Lorem ipsum dolor sit amet consectetur. Consequat sollicitudin faucibus amet duis cras varius. Venenatis interdum porta."
          style={styles.modalText}
        />
      </CustomModal>
    </>
  );
}
