import React from 'react';
import {Image, ImageSourcePropType, StyleSheet, View} from 'react-native';
import {CustomText} from 'src/components/shared/CustomText';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import CustomCount from 'src/components/shared/CustomCount/CustomCount';
import {scale, vs} from 'react-native-size-matters';
import {colors} from 'src/theme/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface ItemType {
  id: number;
  title: string;
  price: string;
  image: ImageSourcePropType;
}

interface BasketCardProps {
  item: ItemType;
}

const BasketCard: React.FC<BasketCardProps> = ({item}) => {
  return (
    <View style={styles.listItemContainer}>
      <Image style={styles.itemImage} source={item.image} />
      <View style={styles.flex}>
        <View style={styles.row}>
          <CustomText
            style={styles.itemTitle}
            text={item.title}
            variant="Figtree"
            textColor={colors.darkGreen}
          />
          <CustomTouchableSVG onPress={() => {}}>
            <Ionicons name="close" size={20} color={colors.warning} />
          </CustomTouchableSVG>
        </View>
        <View style={styles.row}>
          <View>
            <CustomText
              text={item.price}
              variant="label"
              textColor={colors.primaryGreen}
            />
          </View>
          <CustomCount containerStyle={styles.countContainer} />
        </View>
      </View>
    </View>
  );
};

export default BasketCard;

const styles = StyleSheet.create({
  flex: {flex: 1},
  listItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: vs(14),
    borderColor: colors.grey,
    borderBottomWidth: 1,
  },
  countContainer: {
    width: scale(75),
    height: vs(30),
  },
  itemTitle: {
    width: scale(170),
  },
  itemImage: {
    marginRight: scale(16),
    width: scale(50),
    height: vs(60),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
