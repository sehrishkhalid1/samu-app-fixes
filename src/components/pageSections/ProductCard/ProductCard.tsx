import React from 'react';
import {
  View,
  StyleSheet,
  TextStyle,
  ViewStyle,
  Image,
  ImageStyle,
} from 'react-native';
import {CustomText} from '../../shared/CustomText';
import {colors} from '../../../theme/colors';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {CustomTouchableSVG} from '../../shared/CustomTouchableSVG';
import PlusSVG from 'assets/svg/PlusSVG';
import {ProductItems} from 'src/api/getProductSearchAPI/types';
import { scale } from 'react-native-size-matters';

interface Props {
  item: ProductItems;
}
interface Styles {
  mainContainer: ViewStyle;
  imageStyle: ImageStyle;
  title: TextStyle;
  price: TextStyle;
  addButton: TextStyle;
}

const theme = createCustomTheme();

const styles = StyleSheet.create<Styles>({
  mainContainer: {
    borderWidth: 1,
    borderColor: colors.grey,
    borderRadius: scale(7.5),
    padding: scale(7.5),
    width: 124,
    position: 'relative',
    alignItems: 'center',
    marginRight: scale(3.8),
  },
  imageStyle: {
    width: 84,
    height: undefined,
    aspectRatio: 84 / 80,
  },
  title: {
    color: colors.darkGreen,
    fontSize: 15,
    textAlign: 'center',
    alignSelf: 'center',
    marginTop: scale(7.5),
  },
  price: {
    color: colors.primaryGreen,
    fontSize: 15,
    textAlign: 'center',
    alignSelf: 'center',
    marginTop: scale(3.8),
  },
  addButton: {
    borderRadius: 9999,
    backgroundColor: colors.primaryGreen,
    position: 'absolute',
    padding: scale(7.5),
    right: -2,
    bottom: -4,
  },
});
export default function ProductCard({item}: Props) {
  return (
    <View style={styles.mainContainer}>
      <Image
        source={{uri: item?.images[0]?.originalUrl}}
        style={styles.imageStyle}
      />
      <CustomText text={item?.name} variant={'label'} style={styles.title} />
      <CustomText
        text={`₦${item?.price}`}
        variant={'label'}
        style={styles.price}
      />
      <CustomTouchableSVG
        onPress={() => console.log('Clicked Product')}
        containerStyle={styles.addButton}>
        <PlusSVG width={15} height={15} />
      </CustomTouchableSVG>
    </View>
  );
}
