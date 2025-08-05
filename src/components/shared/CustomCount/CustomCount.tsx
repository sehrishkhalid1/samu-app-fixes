import React, {useState} from 'react';
import {StyleProp, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {colors} from 'src/theme/colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import {CustomText} from '../CustomText';
import {CustomTouchableSVG} from '../CustomTouchableSVG';

interface CustomCountProps {
  containerStyle?: ViewStyle;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: TextStyle;
}
const CustomCount: React.FC<CustomCountProps> = ({
  containerStyle,
  buttonStyle,
  textStyle,
}) => {
  const [value, setValue] = useState(1);
  return (
    <View style={[styles.container, containerStyle]}>
      <CustomTouchableSVG
        onPress={() => setValue(prevState => prevState - 1)}
        disabled={value === 1}
        containerStyle={buttonStyle}>
        <AntDesign color={colors.darkGreen} name="minus" size={15} />
      </CustomTouchableSVG>
      <View>
        <CustomText
          variant="small"
          text={value}
          textColor={colors.darkGreen}
          style={textStyle}
        />
      </View>
      <CustomTouchableSVG
        onPress={() => setValue(prevState => prevState + 1)}
        containerStyle={buttonStyle}>
        <Octicons color={colors.darkGreen} name="plus" size={15} />
      </CustomTouchableSVG>
    </View>
  );
};

export default CustomCount;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: colors.grey,
    borderRadius: moderateScale(30),
    padding:scale(5),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
