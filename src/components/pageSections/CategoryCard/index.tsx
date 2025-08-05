import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import {CustomText} from 'src/components/shared/CustomText';
import {colors} from 'src/theme/colors';
import {
  heightPercentageScale,
  widthPercentageScale,
} from 'src/theme/dimensions';
import {CarouselItem} from 'src/api/homePageAPI/types';

interface Props {
  item: CarouselItem;
}
const CategoryCard = ({item}: Props) => {
  return (
    <CustomTouchableSVG
      onPress={() => console.log('Clicked Product')}
      containerStyle={styles.categoriesButton}>
      <Image
        style={styles.categoriesImage}
        resizeMode="contain"
        source={{uri: item?.icon}}
      />
      <CustomText
        text={item?.title}
        variant="title"
        textColor={colors.darkGreen}
        style={styles.carouselButtonText}
        numberOfLines={1}
      />
    </CustomTouchableSVG>
  );
};

export default CategoryCard;
interface Styles {
  categoriesButton: ViewStyle;
  categoriesImage: ImageStyle;
  carouselButtonText: TextStyle;
}
const styles = StyleSheet.create<Styles>({
  categoriesButton: {
    marginHorizontal: widthPercentageScale(2.5),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: heightPercentageScale(3),
  },
  categoriesImage: {
    width: widthPercentageScale(12),
    height: widthPercentageScale(12),
    bottom: heightPercentageScale(0.7),
  },
  carouselButtonText: {
    lineHeight: 0,
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: widthPercentageScale(3.8),
  },
});
