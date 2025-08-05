import {StatusBar, View, ViewStyle} from 'react-native';
import {colors} from 'src/theme/colors';
import {createCustomTheme} from 'src/theme/createCustomTheme';

const theme = createCustomTheme();

interface Props {
  containerStyle?: ViewStyle;
  backgroundColor?: string;
}

export default function CustomStatusBar({
  containerStyle,
  backgroundColor,
}: Props) {
  return (
    <>
      <View
        style={[
          containerStyle,
          {
            backgroundColor: backgroundColor
              ? backgroundColor
              : colors.primaryGreen,
            height: 40,
          },
        ]}
      />
      <StatusBar barStyle={'light-content'} />
    </>
  );
}
