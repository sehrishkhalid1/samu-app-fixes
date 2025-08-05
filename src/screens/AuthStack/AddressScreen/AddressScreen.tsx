import {yupResolver} from '@hookform/resolvers/yup';
import {useRoute} from '@react-navigation/native';
import React, {useEffect} from 'react';
import {Controller, useForm} from 'react-hook-form';
import {ScrollView, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {CustomButton} from 'src/components/shared/CustomButton';
import {CustomTextInput} from 'src/components/shared/CustomInputText';
import {GOOGLE_MAPS_API_KEY} from 'src/redux/app/constants';
import * as yup from 'yup';
import {updateAddressAPI} from '../../../api/updateAddressAPI';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import store from '../../../redux';
import {CREATE_ADDRESS_REQUEST} from '../../../redux/user/constants';
import {selectCreateAddressForm} from '../../../redux/user/selectors';
import {
  setCreateAddressForm,
  updateAddressFailure,
  updateAddressSuccess,
} from '../../../redux/user/slice';
import {AuthStackRouteProps} from '../../../routes/AuthStack';
import {Route} from '../../../routes/Route';
import {colors} from '../../../theme/colors';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {CustomHintText} from 'src/components/shared/CustomHintText';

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
  inputContainerStyle: ViewStyle;
  item: ViewStyle;
  inputStyle: ViewStyle;
  autocompleteListViewStyle: ViewStyle;
}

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
  autocompleteListViewStyle: {
    borderWidth: 1,
    borderColor: colors.dark,
    borderRadius: moderateScale(10),
    position: 'absolute',
    top: vs(48),
    left: 0,
    right: 0,
    zIndex: 10000,
    elevation: 3,
  },
});

export default function AddressScreen() {
  const {
    params: {createFromAccount},
  } = useRoute<AuthStackRouteProps<Route.AddressScreen>>();

  const {street, unit, province, city, zip, country} = useSelector(
    selectCreateAddressForm,
  );

  const dispatchStore = useDispatch();

  const validationSchema = yup.object<FormValues>().shape({
    street: yup.string().required('Please enter your address'),
    unit: yup.string().optional(),
    province: yup.string().required('Please enter your province'),
    city: yup.string().required('Please enter your city'),
    zip: yup.string().required('Please enter your zip'),
    country: yup.string().required('Please enter your country'),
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

  useEffect(() => {
    reset({
      street,
      unit,
      province,
      city,
      zip,
      country,
    });
  }, [street, unit, province, city, zip, country, reset]);

  const onSubmit = () => {
    if (createFromAccount) {
      const addresses = store.getState().user.user.addresses;
      if (addresses !== undefined) {
        addresses.some(
          async ({
            _id,
            name,
            primary,
            street,
            unit,
            province,
            city,
            zip,
            country,
            geometry,
          }) => {
            if (primary) {
              try {
                const response: Awaited<ReturnType<typeof updateAddressAPI>> =
                  await updateAddressAPI(
                    _id,
                    name,
                    false,
                    street,
                    unit,
                    province,
                    city,
                    zip,
                    country,
                    geometry,
                  );
                const json = await response.json();
                if (
                  'status' in response &&
                  response.status >= 200 &&
                  response.status < 300
                ) {
                  store.dispatch(updateAddressSuccess());
                } else {
                  store.dispatch(updateAddressFailure({message: json.message}));
                }
              } catch (error) {
                store.dispatch(updateAddressFailure(error));
              }
              return true;
            }
            return false;
          },
        );
      }
    }
    dispatchStore({
      type: CREATE_ADDRESS_REQUEST,
      payload: {createFromAccount},
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        titleColor={colors.darkGreen}
        containerBackgroundColor={colors.white}
        startButtonIconType="circular-back"
      />
      <ScrollView style={styles.mainContainer}>
        <View style={{paddingHorizontal: scale(13)}}>
          <CustomText
            variant="h1"
            text={'WE NEED YOUR ADDRESS'}
            style={styles.title}
            textColor={colors.darkGreen}
          />
          <View>
            <Controller
              control={control}
              name="street"
              render={({field: {onChange, onBlur, value}}) => {
                return (
                  <View style={[styles.item, {zIndex: 3, elevation: 3}]}>
                    <CustomText
                      variant="label"
                      text="Address Line 1"
                      textColor={colors.darkGreen}
                    />
                    <GooglePlacesAutocomplete
                      placeholder="Enter your Address"
                      onPress={(data, details = null) => {
                        // 'details' is provided when fetchDetails = true
                        if (details) {
                          const addressComponents = details.address_components;
                          let a_street = '',
                            a_unit = '',
                            a_city = '',
                            a_province = '',
                            a_postcode = '',
                            a_country = '';

                          addressComponents.forEach(component => {
                            if (component.types.includes('street_number')) {
                              a_street = component.long_name;
                            }
                            if (component.types.includes('route')) {
                              a_street =
                                a_street !== ''
                                  ? `${a_street} ${component.long_name}`
                                  : component.long_name;
                            }
                            if (component.types.includes('subpremise')) {
                              a_unit = component.long_name;
                            }
                            if (component.types.includes('locality')) {
                              a_city = component.long_name;
                            }
                            if (
                              component.types.includes(
                                'administrative_area_level_1',
                              )
                            ) {
                              a_province = component.long_name;
                            }
                            if (component.types.includes('postal_code')) {
                              a_postcode = component.long_name;
                            }
                            if (component.types.includes('country')) {
                              a_country = component.long_name;
                            }
                          });
                          onChange(a_street);
                          dispatchStore(
                            setCreateAddressForm({
                              street: a_street,
                              unit: a_unit,
                              city: a_city,
                              province: a_province,
                              zip: a_postcode,
                              country: a_country,
                            }),
                          );
                        }
                      }}
                      query={{
                        key: `${GOOGLE_MAPS_API_KEY}`,
                        language: 'en',
                        types: 'address', // Use types for addressing specific place types
                      }}
                      styles={{
                        textInput: [styles.inputStyle],
                        textInputContainer: styles.inputContainerStyle,
                        listView: styles.autocompleteListViewStyle,
                      }}
                      suppressDefaultStyles={false}
                      enablePoweredByContainer={false}
                      fetchDetails={true}
                      // listViewDisplayed={true}
                      textInputProps={{
                        value: value, // Set the value of the input
                        onBlur: onBlur, // Notify react-hook-form on blur
                        onChange: e => {
                          onChange(e.nativeEvent.text);
                          dispatchStore(
                            setCreateAddressForm({
                              street: e.nativeEvent.text,
                            }),
                          );
                        }, // Update the value on change
                        cursorColor: colors.darkGreen,
                      }}
                      listEmptyComponent={
                        <View
                          style={{
                            backgroundColor: colors.white,
                            paddingVertical: scale(3.8),
                          }}>
                          <CustomText
                            text={'No Data'}
                            variant={'text'}
                            style={{alignSelf: 'center'}}
                          />
                        </View>
                      }
                      debounce={300}
                      disableScroll
                    />
                    {errors.street && (
                      <CustomHintText message={errors.street.message || ''} />
                    )}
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
                          setCreateAddressForm({
                            unit: val,
                          }),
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
                          setCreateAddressForm({
                            city: val,
                          }),
                        );
                      }}
                      placeholder="Please enter your city"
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
                          setCreateAddressForm({
                            province: val,
                          }),
                        );
                      }}
                      placeholder="Please enter your province"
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
                          setCreateAddressForm({
                            zip: val,
                          }),
                        );
                      }}
                      placeholder="Please enter your postal code"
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
                      variant="small"
                      text="Country"
                      textColor={colors.darkGreen}
                    />
                    <CustomTextInput
                      value={value}
                      onChange={(val: any) => {
                        onChange(val);
                        dispatchStore(
                          setCreateAddressForm({
                            country: val,
                          }),
                        );
                      }}
                      placeholder="Please enter your country"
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
      </ScrollView>
      <CustomButton
        text="Continue"
        onPress={handleSubmit(onSubmit)}
        hasBackView
      />
    </SafeAreaView>
  );
}
