import React from 'react';
import {StyleSheet, TextStyle, View} from 'react-native';
import {colors} from '../../../theme/colors';
import {CustomText} from '../../shared/CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import ClockSVG from 'assets/svg/ClockSVG';
import { scale } from 'react-native-size-matters';

const theme = createCustomTheme();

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
  hours: string;
  distance: string;
}

export default function TimeBar({hours, distance}: Props) {
  return (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      <ClockSVG />
      <CustomText
        style={styles.rate}
        text={`${hours} (${distance})`}
        variant={'label'}
      />
    </View>
  );
}
