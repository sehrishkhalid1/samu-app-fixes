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
const ChipCard = ({item}: Props) => {
  return (
    <CustomTouchableSVG
      onPress={() => console.log('Clicked Product')}
      containerStyle={styles.chipButton}>
      <Image
        style={styles.chipImage}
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

export default ChipCard;
interface Styles {
  chipButton: ViewStyle;
  chipImage: ImageStyle;
  carouselButtonText: TextStyle;
}
const styles = StyleSheet.create<Styles>({
  chipButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    shadowColor: '#fff',
    shadowOpacity: 0.2,
    shadowOffset: {width: 0.2, height: 0.2},
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: widthPercentageScale(5),
    borderRadius: 40,
    marginTop: heightPercentageScale(2),
    marginHorizontal: widthPercentageScale(1.2),
    height: heightPercentageScale(5.1),
  },
  chipImage: {
    width: widthPercentageScale(4.6),
    height: widthPercentageScale(4.6),
    right: widthPercentageScale(1),
  },
  carouselButtonText: {
    lineHeight: 0,
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: widthPercentageScale(3.8),
  },
});
