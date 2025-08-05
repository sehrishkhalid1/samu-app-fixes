import {useNavigation} from '@react-navigation/native';
import {useCallback} from 'react';
import {Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {
  checkMultiple,
  PERMISSIONS,
  requestMultiple,
} from 'react-native-permissions';
import {useDispatch} from 'react-redux';
import {REVERSE_GEOCODING_REQUEST} from 'src/redux/user/constants';
import {HomeStackNavigation} from 'src/routes/HomeStack';
import {addressScreenPushAction} from 'src/routes/navigationActionCreators';
import {Route} from 'src/routes/Route';

const Permisions =
  Platform.OS === 'ios'
    ? [PERMISSIONS.IOS.LOCATION_ALWAYS, PERMISSIONS.IOS.LOCATION_WHEN_IN_USE]
    : [
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
      ];

export const useLocation = () => {
  const navigation = useNavigation<HomeStackNavigation>();
  const dispatchStore = useDispatch();
  const toAddressScreen = useCallback(
    (address = {}) => {
      navigation.dispatch(addressScreenPushAction(address));
    },
    [navigation],
  );

  const getLocation = () => {
    Geolocation.getCurrentPosition(
      async (position: any) => {
        const {latitude: lat, longitude: lng} = position.coords;
        dispatchStore({
          type: REVERSE_GEOCODING_REQUEST,
          payload: {
            lat,
            lng,
          },
        });
      },
      (error: any) => {
        console.error(error);
        toAddressScreen();
      },
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  };
  const checkPermission = async () => {
    try {
      let res = await checkMultiple(Permisions);
      if (!Object.values(res).includes('granted')) {
        navigation.navigate(Route.LocationScreen);
        return false;
      }
      return true;
    } catch (error: any) {
      console.log(
        '===========ERROR checkMultipleING PERMISSION FOR LOCATION===========',
        error.message,
      );
    }
  };

  const requestPermission = async () => {
    try {
      const res = await requestMultiple(Permisions);
      if (!Object.values(res).includes('granted')) {
        navigation.navigate(Route.AddressScreen);
      }
      getLocation();
    } catch (error: any) {
      console.log('====+REQUIRST+++ ERORR', error?.message);
    }
  };

  return {
    checkPermission,
    requestPermission,
  };
};
