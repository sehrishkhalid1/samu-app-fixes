import React from 'react';
import {StyleSheet, TextInput, View} from 'react-native';
import {moderateScale, scale, ViewStyle, vs} from 'react-native-size-matters';

interface SearchBarProps {
  value: string;
  onChangeText: (txt: string) => void;
  placeholder: string;
  inputDisable?: boolean;
  onFocus: any;
}
const SearchBar: React.FC<SearchBarProps> = props => {
  const {value, onChangeText, placeholder, inputDisable, onFocus} = props;
  return (
    <TextInput
      style={styles.textInput}
      placeholderTextColor={'#6B6B6B'}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      onPressIn={onFocus}
      autoFocus={!inputDisable ? true : false}
      editable={!inputDisable ? true : false}
    />
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  textInput: {
    flex: 1,
    color: '#6B6B6B',
    paddingHorizontal: scale(7),
    fontSize: scale(14.2),
    fontWeight: '500',
  },
});
