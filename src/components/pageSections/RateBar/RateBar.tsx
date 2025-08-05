import React from 'react';
import {StyleSheet, TextStyle, View} from 'react-native';
import {colors} from '../../../theme/colors';
import RateSVG from 'assets/svg/RateSVG';
import {CustomText} from '../../shared/CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {scale} from 'react-native-size-matters';

interface Styles {
  rate: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  rate: {
    fontSize: 12,
    color: `${colors.primary400}`,
    paddingLeft: scale(7.5),
  },
});

interface Props {
  rate: number;
  followers: string;
}

export default function RateBar({rate, followers}: Props) {
  return (
    <View style={{flexDirection: 'row'}}>
      <View
        style={{
          borderRightColor: colors.primary300,
          borderRightWidth: 1,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <RateSVG />
        <CustomText
          text={`${rate}`}
          variant={'label'}
          style={[
            styles.rate,
            {
              paddingRight: scale(7.5),
            },
          ]}
        />
      </View>
      <CustomText text={`${followers}`} variant={'label'} style={styles.rate} />
    </View>
  );
}
