import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {colors} from '../../../theme/colors';

interface Styles {
  container: ViewStyle;
  indicator: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 7.5,
  },
});

interface ContainerStyle {
  containerStyle?: StyleProp<ViewStyle> | undefined;
  activePage: number;
  pages: any[];
}

type Props = ContainerStyle;

export function Dots({activePage, pages, containerStyle}: Props) {
  return (
    <View
      style={[
        styles.container,
        containerStyle,
        {width: pages.length * 10 + (pages.length - 1) * 20},
      ]}>
      {pages.map((page, index) => (
        <View
          key={index.toString()}
          style={[
            styles.indicator,
            {
              backgroundColor:
                activePage === index
                  ? colors.primaryGreen
                  : `${colors.customGreenTwo}33`,
            },
          ]}
        />
      ))}
    </View>
  );
}
