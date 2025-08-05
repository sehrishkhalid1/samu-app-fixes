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
import {Collection} from 'src/api/browsePageAPI/types';
import {CustomText} from '../../shared/CustomText';
import {colors} from '../../../theme/colors';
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
    width: 90,
  },
  image: {
    width: 48,
    height: undefined,
    aspectRatio: 48 / 48,
    alignSelf: 'center',
    marginTop: scale(3.8),
  },
  title: {
    alignSelf: 'center',
    marginTop: scale(7.5),
    textAlign: 'center',
    width: 80,
  },
});
export default function IconGridPageSectionProduct({items}) {
  return (
    <View style={styles.container}>
      {items.map(({imageId, title}: Collection, index) => (
        <View key={index} style={styles.itemContainer}>
          <Image source={imageId.thumbnailUrl} style={styles.image} />
          <CustomText
            text={title}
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
