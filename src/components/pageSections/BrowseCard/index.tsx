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
import {ProductGridItem} from 'src/api/explorePageAPI/types';

interface Props {
  item: ProductGridItem;
}
const BrowseCard = ({item}: Props) => {
  return (
    <CustomTouchableSVG
      onPress={() => console.log('Clicked Product')}
      containerStyle={styles.browseButton}>
      <Image
        style={styles.browseButtonImage}
        resizeMode="contain"
        source={{uri: item?.icon}}
      />
      <CustomText
        text={item?.title}
        variant="title"
        textColor={colors.darkGreen}
        style={styles.browseButtonText}
        numberOfLines={2}
      />
    </CustomTouchableSVG>
  );
};

export default BrowseCard;
interface Styles {
  browseButton: ViewStyle;
  browseButtonImage: ImageStyle;
  browseButtonText: TextStyle;
}
const styles = StyleSheet.create<Styles>({
  browseButton: {
    height: heightPercentageScale(11),
    width: widthPercentageScale(21),
    marginLeft: widthPercentageScale(2.5),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: heightPercentageScale(1.2),
  },
  browseButtonImage: {
    width: widthPercentageScale(12),
    height: widthPercentageScale(12),
  },
  browseButtonText: {
    lineHeight: 0,
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: widthPercentageScale(3.8),
    top: heightPercentageScale(0.5),
  },
});
