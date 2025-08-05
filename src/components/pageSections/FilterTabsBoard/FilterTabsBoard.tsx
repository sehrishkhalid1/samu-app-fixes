import React, {useState} from 'react';
import {View, ViewStyle, StyleSheet} from 'react-native';
import {tab} from '../../../screens/BrowseStack/CategoryResultScreen/pageContentData';
import {CustomTabButton} from '../../shared/CustomTabButton';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import { scale } from 'react-native-size-matters';

const theme = createCustomTheme();

interface Props {
  tabs?: tab[];
  onChange?: (value: string) => void;
}
interface Styles {
  mainContainer: ViewStyle;
  item: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  mainContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  item: {
    borderRadius: 9999,
    padding: 0,
    backgroundColor: 'red',
  },
});

export default function FilterTabsBoard({tabs = [], onChange}: Props) {
  const [activeId, setActiveId] = useState(tabs[0].value);

  const changeActiveId = (value: string) => {
    if (onChange) {
      onChange(value);
    }
    setActiveId(value);
  };

  return (
    <View style={styles.mainContainer}>
      {tabs?.map(({name, value}: tab, index) => (
        <CustomTabButton
          text={name}
          active={activeId === value}
          key={index}
          onPress={() => changeActiveId(value)}
          containerStyle={{marginRight: scale(7.5)}}
        />
      ))}
    </View>
  );
}
