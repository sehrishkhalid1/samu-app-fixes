/* eslint-disable react-native/no-inline-styles */
import CaretSVG from 'assets/svg/CaretSVG';
import PlusSVG from 'assets/svg/PlusSVG';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {scale} from 'react-native-size-matters';
import {CustomModal} from 'src/components/shared/CustomModal';
import {CustomRadioButton} from 'src/components/shared/CustomRadioButton';
import {CustomRadioLabel} from 'src/components/shared/CustomRadioLabel';
import {CustomText} from 'src/components/shared/CustomText';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import {colors} from 'src/theme/colors';

interface SelectAddressModalProps {
  isVisible: boolean;
  setVisible: (arg: boolean) => void;
  onSelectedAddressChange: (arg?: any) => void;
  onAddNewAddressPress: (arg?: any) => void;
  addresses: any[];
  selectedAddressId: string | null;
}

const SelectAddressModal: React.FC<SelectAddressModalProps> = props => {
  const {
    isVisible,
    setVisible,
    addresses,
    selectedAddressId,
    onSelectedAddressChange,
    onAddNewAddressPress,
  } = props;
  return (
    <CustomModal
      isVisible={isVisible}
      onBackdropPress={() => setVisible(false)}
      title="Your Addresses"
      titleStyle={{fontSize: 26}}
      cancelText=""
      okText=""
      containerStyle={{paddingHorizontal: scale(15)}}>
      <View style={{marginTop: scale(22.4)}}>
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
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.addressIconContainer}>
                <PlusSVG width="20" height="20" />
              </View>
              <CustomText
                variant="text"
                text="Add New Address"
                style={{
                  alignSelf: 'center',
                  marginLeft: scale(15),
                }}
                textColor={colors.primaryGreen}
              />
            </View>
            <CaretSVG />
          </CustomTouchableSVG>
        </View>
      </View>
    </CustomModal>
  );
};

export default SelectAddressModal;

const styles = StyleSheet.create({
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
