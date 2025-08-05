import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {colors} from '../../../theme/colors';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import CaretSVG from 'assets/svg/CaretSVG';
import {RootStackNavigation} from 'src/routes/RootStack';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {CustomRadioLabel} from '../../../components/shared/CustomRadioLabel';
import {CustomRadioButton} from 'src/components/shared/CustomRadioButton';
import PlusSVG from 'assets/svg/PlusSVG';
import {addressEditScreenPushAction} from 'src/routes/navigationActionCreators';
import {scale} from 'react-native-size-matters';
import EditSVG from 'assets/svg/EditSVG';
import {useDispatch, useSelector} from 'react-redux';
import {
  GET_USER_ADDRESSES_REQUEST,
  UPDATE_ADDRESS_REQUEST,
} from '../../../redux/user/constants';
import {selectUserUserAddresses} from '../../../redux/user/selectors';
import {CustomStatusBar} from 'src/components/shared/CustomStatusBar';
import {setUserAddress} from '../../../redux/user/slice';
import {Route} from '../../../routes/Route';
import {useHeaderUserAddresses} from 'src/components/shared/CustomHeader/useHeaderUserAddresses';

const theme = createCustomTheme();

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  mainContainer: ViewStyle;
  title: TextStyle;
  addressSelectButton: ViewStyle;
  radioButtonContainer: ViewStyle;
  activeRadioButton: ViewStyle;
  linkItem: ViewStyle;
  addressIconContainer: ViewStyle;
}

interface RadioButtonProps {
  street: string;
  city: string;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.primaryGreen,
    position: 'relative',
  },
  header: {},
  mainContainer: {
    height: '100%',
    flex: 1,
    paddingHorizontal: scale(15),
    backgroundColor: colors.white,
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 32,
    color: colors.darkGreen,
    marginTop: 10,
  },
  addressSelectButton: {
    backgroundColor: colors.green500,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scale(7.5) + 5,
    marginTop: scale(15),
    borderRadius: 9999,
  },
  radioButtonContainer: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    paddingHorizontal: scale(15),
    paddingVertical: scale(7.5),
  },
  activeRadioButton: {
    borderColor: colors.primaryGreen,
    borderWidth: 1,
    backgroundColor: `${colors.primaryGreen}20`,
    borderRadius: 10,
  },
  linkItem: {
    paddingVertical: scale(15),
    paddingHorizontal: scale(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.grey,
  },
  addressIconContainer: {
    borderRadius: 9999,
    backgroundColor: colors.primaryGreen,
    padding: scale(7.5),
  },
});

export default function AccountAddressScreen() {
  const navigation = useNavigation<RootStackNavigation>();

  const {
    addresses,
    selectedAddressId,
    onSelectedAddressChange,
    onAddNewAddressPress,
  } = useHeaderUserAddresses(true);
  return (
    <>
      <View style={styles.container}>
        <CustomStatusBar />
        <CustomHeader
          title="ADDRESSES"
          titleColor={colors.white}
          containerBackgroundColor={colors.primaryGreen}
          startButtonIconType="back"
        />
        <View style={styles.mainContainer}>
          <ScrollView style={{paddingTop: theme.spacing.l}}>
       
            {(addresses || []).map(({_id, street, city}) => (
              <CustomRadioButton
                key={_id}
                id={_id}
                label={<CustomRadioLabel address={street} city={city} />}
                containerStyle={[
                  styles.radioButtonContainer,
                  selectedAddressId === _id ? styles.activeRadioButton : {},
                ]}
                onPress={onSelectedAddressChange}
                color={colors.primaryGreen}
                borderColor={colors.primaryGreen}
                selected={selectedAddressId === _id}
              />
            ))}
            <View style={{paddingHorizontal: scale(7.5)}}>
              <CustomTouchableSVG
                containerStyle={styles.linkItem}
                onPress={onAddNewAddressPress}>
                <View
                  style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
                  <View style={styles.addressIconContainer}>
                    <PlusSVG width="20" height="20" />
                  </View>
                  <CustomText
                    variant="text"
                    text="Add New Address"
                    style={{alignSelf: 'center', marginLeft: scale(15)}}
                    textColor={colors.primaryGreen}
                  />
                </View>
                <CaretSVG />
              </CustomTouchableSVG>
            </View>
            <View style={{paddingHorizontal: scale(7.5)}}>
              <CustomTouchableSVG
                containerStyle={styles.linkItem}
                onPress={() => {
                  navigation.dispatch(
                    addressEditScreenPushAction({addressId: selectedAddressId}),
                  );
                }}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={styles.addressIconContainer}>
                    <EditSVG width="20" height="20" />
                  </View>
                  <CustomText
                    variant="text"
                    text="Edit Address"
                    style={{alignSelf: 'center', marginLeft: scale(15)}}
                    textColor={colors.primaryGreen}
                  />
                </View>
                <CaretSVG />
              </CustomTouchableSVG>
            </View>
          </ScrollView>
        </View>
      </View>
    </>
  );
}
