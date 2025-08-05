import {useNavigation} from '@react-navigation/native';
import React, {useCallback} from 'react';
import {
  Image,
  ImageStyle,
  StatusBar,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {scale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';
import {setOnboard} from 'src/redux/settings/slice';
import {AuthStackNavigation} from 'src/routes/AuthStack';
import {testIDs} from '../../assets/testIDs';
import {OnboardingPagerView} from '../../components/onboarding/OnboardingPagerView';
import {CustomButton} from '../../components/shared/CustomButton';
import {Route} from '../../routes/Route';
import {colors} from '../../theme/colors';

interface Styles {
  container: ViewStyle;
  logo: ImageStyle;
  getStartedButton: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.grey,
  },
  logo: {
    width: scale(107),
    height: undefined,
    aspectRatio: 142 / 57,
    alignSelf: 'center',
    marginTop: scale(6),
  },
  getStartedButton: {
    marginVertical: 10,
  },
});

export default function OnboardingScreen() {
  const navigation = useNavigation<AuthStackNavigation>();

  const dispatchStore = useDispatch();

  const onGetStartedPress = useCallback(() => {
    dispatchStore(setOnboard());
    navigation.navigate(Route.SignUpScreen);
  }, [dispatchStore, navigation]);

  return (
    <SafeAreaView style={styles.container} testID={testIDs.onboardingScreen.id}>
      <StatusBar
        translucent
        barStyle="dark-content"
        backgroundColor="rgba(0, 0, 0, 0)"
      />
      <Image source={require('@assets/images/logo.png')} style={styles.logo} />
      <OnboardingPagerView />
      <CustomButton
        onPress={onGetStartedPress}
        text="Get Started"
        containerStyle={styles.getStartedButton}
        touchableBackgroundColor={colors.darkGreen}
        testID={testIDs.onboardingScreen.getStartedButton.id}
      />
    </SafeAreaView>
  );
}
