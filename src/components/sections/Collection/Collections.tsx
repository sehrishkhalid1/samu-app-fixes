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
import {GetAllCollectionsResponseBody} from '../../../api/getAllCollectionsAPI/types';
import { scale } from 'react-native-size-matters';

const theme = createCustomTheme();

interface Styles {
  iconItemContainer: ViewStyle;
  iconTitle: TextStyle;
  container: ViewStyle;
  itemContainer: ViewStyle;
  image: ImageStyle;
  title: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  iconItemContainer: {
    marginBottom: 15,
  },
  iconTitle: {
    marginStart: scale(7.5),
    textAlign: 'center',
    color: colors.darkGreen,
    marginTop: 12,
  },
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
    marginTop: scale(7.5),
  },
  title: {
    alignSelf: 'center',
    marginTop: scale(7.5),
    textAlign: 'center',
    width: 80,
  },
});

interface Props extends GetAllCollectionsResponseBody {
  titleText: string;
}

export default function Collections({titleText, collections}: Props) {
  return (
    <View style={styles.iconItemContainer}>
      <CustomText text={titleText} variant="h2" style={styles.iconTitle} />
      <View style={styles.container}>
        {collections.map(({id, title, imageId: {thumbnailUrl}}) => (
          <View key={id} style={styles.itemContainer}>
            <Image source={{uri: thumbnailUrl}} style={styles.image} />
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
    </View>
  );
}
