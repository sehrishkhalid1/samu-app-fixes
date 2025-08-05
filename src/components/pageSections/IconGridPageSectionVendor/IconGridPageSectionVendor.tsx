import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {CustomText} from '../../shared/CustomText';
import {colors} from '../../../theme/colors';
import {shadowVariants} from '../../../theme/shadows';
import {Store} from '../../../api/browsePageAPI/types';
import { scale } from 'react-native-size-matters';

const theme = createCustomTheme();

interface Styles {
  container: ViewStyle;
  itemContainer: ViewStyle;
  image: ImageStyle;
  title: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'center',
  },
  itemContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 5,
    marginVertical: 2,
    paddingBottom: scale(7.5),
    borderRadius: 8,
    ...shadowVariants.elevation2,
  },
  image: {
    width: 109,
    height: undefined,
    aspectRatio: 109 / 87,
    alignSelf: 'center',
    marginTop: scale(3.8),
    borderTopStartRadius: 8,
    borderTopEndRadius: 8,
  },
  title: {
    alignSelf: 'flex-start',
    marginTop: scale(7.5),
    textAlign: 'center',
    marginStart: 8,
    width: 92,
  },
});

export default function IconGridPageSectionVendor({items}) {
  return (
    <View style={styles.container}>
      {items.map(({image, name}: Store, index) => (
        <View key={index} style={styles.itemContainer}>
          <Image source={image.thumbnailUrl} style={styles.image} />
          <CustomText
            text={name}
            variant="title"
            textColor={colors.darkGreen}
            style={styles.title}
            numberOfLines={2}
          />
        </View>
      ))}
    </View>
  );
}
