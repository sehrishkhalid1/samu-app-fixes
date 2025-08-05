import React from 'react';
import {View, StyleSheet, ViewStyle, Image, ImageStyle} from 'react-native';
import {CustomText} from '../../shared/CustomText';
import {colors} from '../../../theme/colors';
import {TimeBar} from '../TimeBar';
import {RateBar} from '../RateBar';
import {StoreItems} from 'src/api/getProductSearchAPI/types';
import {scale} from 'react-native-size-matters';

interface Props {
  item: StoreItems;
}
interface Styles {
  topSide: ViewStyle;
  shopImage: ImageStyle;
  shopDetail: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  topSide: {
    padding: scale(15),
    flexDirection: 'row',
  },
  shopImage: {
    borderRadius: 8,
    width: 126,
    height: undefined,
    aspectRatio: 126 / 94,
  },
  shopDetail: {
    marginLeft: scale(15),
    justifyContent: 'space-evenly',
  },
});
export default function ShopCard({item}: Props) {
  return (
    <View style={styles.topSide}>
      <Image
        source={{uri: item?.storeImage?.originalUrl}}
        style={styles.shopImage}
      />
      <View style={styles.shopDetail}>
        <CustomText
          text={item?.storeName}
          variant="title"
          textColor={colors.darkGreen}
        />
        <RateBar rate={4.8} followers={'(500+)'} />
        <TimeBar hours={'25-40min'} distance={'2.3mi'} />
      </View>
    </View>
  );
}
