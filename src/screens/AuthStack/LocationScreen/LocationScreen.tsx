import React from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {CustomButton} from 'src/components/shared/CustomButton';
import {useLocation} from 'src/utils/hooks/useLocation';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import {colors} from '../../../theme/colors';

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  mainContainer: ViewStyle;
  title: TextStyle;
  text: TextStyle;
  shareButton: ViewStyle;
  bottomView: ViewStyle;
  mapPointer: ImageStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {},
  mainContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 32,
    color: colors.darkGreen,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    color: colors.dark,
    alignSelf: 'center',
    marginTop: 10,
  },
  shareButton: {
    width: '92%',
    textAlign: 'center',
    paddingVertical: 10,
    alignSelf: 'center',
  },
  bottomView: {
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: `${colors.dark}20`,
    paddingVertical: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  mapPointer: {
    alignSelf: 'center',
    marginTop: 15,
  },
});

export default function LocationScreen() {
  const {requestPermission} = useLocation();

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        titleColor={colors.darkGreen}
        containerBackgroundColor={colors.white}
        startButtonIconType="circular-back"
      />
      <View style={styles.mainContainer}>
        <View style={{paddingHorizontal: 15}}>
          <CustomText
            variant="h1"
            text="WE NEED YOUR ADDRESS"
            style={styles.title}
          />
          <CustomText
            variant="text"
            text="Lorem ipsum dolor sit amet consectetur."
            style={styles.text}
          />
          <Image
            source={require('@assets/images/mapPointer.png')}
            style={styles.mapPointer}
          />
        </View>
        <View style={styles.bottomView}>
          <CustomButton
            text="Share your location"
            onPress={requestPermission}
            containerStyle={styles.shareButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
