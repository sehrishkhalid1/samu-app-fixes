import React from 'react';
import {View, ScrollView, StyleSheet, TextStyle} from 'react-native';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {colors} from '../../../theme/colors';
import {CustomText} from '../../shared/CustomText';
import {CustomProductCard} from '../ProductCard';
import {CustomTouchableSVG} from '../../shared/CustomTouchableSVG';
import RightArrowSVG from 'assets/svg/RightArrowSVG';
import {ShopCard} from '../ShopCard';
import {StoreItems} from 'src/api/getProductSearchAPI/types';
import { scale } from 'react-native-size-matters';

interface Props {
  item: StoreItems;
}

const theme = createCustomTheme();

interface Styles {
  shopBtn: TextStyle;
  shopBtnLabel: TextStyle;
  shopClickBtn: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  shopBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 124,
  },
  shopBtnLabel: {
    alignSelf: 'center',
    textAlign: 'center',
    color: colors.primaryGreen,
    marginBottom: scale(7.5),
    fontWeight: '700',
  },
  shopClickBtn: {
    borderRadius: 9999,
    backgroundColor: `${colors.primaryGreen}40`,
    padding: 12,
  },
});
export default function ShopProductsCard({item}: Props) {
  return (
    <View>
      <ShopCard item={item} />
      <ScrollView
        horizontal={true}
        style={{
          paddingBottom: scale(15),
          paddingLeft: scale(7.5),
        }}>
        {item?.products?.map((item1, index) => (
          <CustomProductCard key={index} item={item1} />
        ))}
        <View style={styles.shopBtn}>
          <CustomText
            text={'Shop All'}
            variant={'label'}
            style={styles.shopBtnLabel}
          />
          <CustomTouchableSVG
            containerStyle={styles.shopClickBtn}
            onPress={() => console.log('Add Selected')}>
            <RightArrowSVG width={20} height={20} />
          </CustomTouchableSVG>
        </View>
      </ScrollView>
    </View>
  );
}
