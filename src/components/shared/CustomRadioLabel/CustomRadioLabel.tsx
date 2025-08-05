import MapPointerActiveSVG from 'assets/svg/MapPointerActiveSVG';
import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {scale} from 'react-native-size-matters';
import {colors} from 'src/theme/colors';
import {CustomText} from '../CustomText';

interface Styles {
  addressIconContainer: ViewStyle;
  radioLabelContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  addressIconContainer: {
    borderRadius: 9999,
    backgroundColor: colors.primaryGreen,
    padding: scale(7.5),
    marginLeft: -scale(7.5) / 2,
  },
  radioLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
    flex: 1,
  },
});

interface Props {
  address: string;
  city: string;
}

export default function CustomRadioLabel({address, city}: Props) {
  return (
    <View style={styles.radioLabelContainer}>
      <View style={styles.addressIconContainer}>
        <MapPointerActiveSVG width={20} height={20} />
      </View>
      <View style={{paddingLeft: scale(15), paddingRight: scale(42.8)}}>
        <CustomText
          variant="label"
          textColor={colors.darkGreen}
          text={address}
          style={{lineHeight: 0}}
          numberOfLines={1}
          ellipsizeMode={'tail'}
        />
        <CustomText
          variant="label"
          textColor={colors.dark}
          text={city}
          style={{lineHeight: 0}}
        />
      </View>
    </View>
  );
}
