import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  View,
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
import {StoreItems} from 'src/api/homePageAPI/types';

interface Props {
  item: StoreItems;
}
const StoreCard = ({item}: Props) => {
  return (
    <CustomTouchableSVG
      containerStyle={styles.storeCard}
      onPress={() => console.log('Clicked Product')}>
      <Image style={styles.storeImage} source={{uri: item?.icon}} />
      <View style={styles.storeCardDetailsContainer}>
        <View style={styles.storeCardDetails}>
          <CustomText
            text={item?.name}
            variant="title"
            textColor={colors.darkGreen}
            numberOfLines={1}
            style={styles.storeTitle}
          />
          <View style={styles.ratings}>
            <Image
              resizeMode="contain"
              style={styles.ratingImage}
              source={require('../../../../assets/images/rating.png')}
            />
            <CustomText
              text={'4.9'}
              variant="small"
              textColor={colors.dark}
              numberOfLines={1}
              style={styles.cardText}
            />
          </View>
        </View>
        <View style={styles.storeTimerContainer}>
          <Image
            style={styles.storeTimerImage}
            resizeMode="contain"
            source={require('../../../../assets/images/timer.png')}
          />
          <CustomText
            text={'25-40min (2.3mi)'}
            variant="small"
            textColor={colors.dark}
            numberOfLines={1}
            style={styles.cardText}
          />
        </View>
      </View>
    </CustomTouchableSVG>
  );
};

export default StoreCard;
interface Styles {
  storeCard: ViewStyle;
  storeImage: ImageStyle;
  storeCardDetailsContainer: ViewStyle;
  storeCardDetails: ViewStyle;
  ratingImage: ImageStyle;
  storeTitle: TextStyle;
  storeTimerContainer: ViewStyle;
  storeTimerImage: ImageStyle;
  ratings: ViewStyle;
  cardText: TextStyle;
}
const styles = StyleSheet.create<Styles>({
  storeCard: {
    marginHorizontal: widthPercentageScale(1.2),
    borderRadius: 8,
    backgroundColor: '#FFF',
    overflow: 'hidden',
    paddingBottom: heightPercentageScale(1.2),
    marginTop: heightPercentageScale(1.2),
    width: widthPercentageScale(46),
  },
  storeImage: {
    width: '100%',
    height: widthPercentageScale(22),
  },
  storeTitle: {
    fontSize: widthPercentageScale(3.8),
  },
  storeCardDetailsContainer: {
    padding: heightPercentageScale(1.2),
  },
  storeCardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ratingImage: {
    width: widthPercentageScale(3.8),
    height: widthPercentageScale(3.8),
    right: widthPercentageScale(1.5),
  },
  storeTimerContainer: {
    marginTop: heightPercentageScale(1),
    flexDirection: 'row',
    alignItems: 'center',
  },
  storeTimerImage: {
    width: widthPercentageScale(3.8),
    height: widthPercentageScale(3.8),
    right: 2,
  },
  ratings: {
    flexDirection: 'row',
  },
  cardText: {
    lineHeight: 0,
    fontSize: widthPercentageScale(3),
  },
});
