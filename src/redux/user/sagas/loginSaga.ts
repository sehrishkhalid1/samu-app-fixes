import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {selectCreateAccountForm, selectAuthenticationType} from '../selectors';
import {loginFailure, loginSuccess, setUser} from '../slice';
import * as RootNavigation from '../../../routes/RootNavigation';
import {Route} from '../../../routes/Route';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {LOGIN_REQUEST, REVERSE_GEOCODING_REQUEST} from '../constants';
import {loginWithPhoneAPI} from '../../../api/loginWithPhoneAPI';
import {LoginWithPhoneResponse} from '../../../api/loginWithPhoneAPI/types';
import {AuthenticationType} from '../initialState';
import {loginWithEmailAPI} from '../../../api/loginWithEmailAPI';
import {LoginWithEmailResponse} from '../../../api/loginWithEmailAPI/types';
import {RootState} from 'src/redux';
import {checkMultiple, PERMISSIONS} from 'react-native-permissions';
import {Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';

const Permisions =
  Platform.OS === 'ios'
    ? [PERMISSIONS.IOS.LOCATION_ALWAYS, PERMISSIONS.IOS.LOCATION_WHEN_IN_USE]
    : [
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
      ];

const checkPermission = async () => {
  try {
    let res = await checkMultiple(Permisions);
    if (!Object.values(res).includes('granted')) {
      RootNavigation.navigate(Route.LocationScreen, {createFromAccount: true});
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

function* loginSaga(): Generator<
  | SelectEffect
  | PutEffect
  | CallEffect<LoginWithPhoneResponse | LoginWithEmailResponse>,
  void,
  never
> {
  const loginRequestedType = yield select(selectAuthenticationType);
  const {phone, email, password} = yield select(selectCreateAccountForm);
  const user = yield select((state: RootState) => state.user);
  if (loginRequestedType === AuthenticationType.PhoneLogin) {
    try {
      const response: Awaited<ReturnType<typeof loginWithPhoneAPI>> =
        yield call(loginWithPhoneAPI, phone);
      const json = yield response.json();
      if (
        'status' in response &&
        response.status >= 200 &&
        response.status < 300
      ) {
        yield put(setUser({uuid: json?.uuid || ''}));
        RootNavigation.navigate(Route.PhoneVerificationStack, {
          screen: Route.PhoneNumberVerificationScreen,
        });
        return;
      }
      // yield put(loginFailure({message: json.message}));
      showToast('error', 'Error', json.message);
      return;
    } catch (error) {
      // yield put(loginFailure(error));
      showToast('error', 'Error', 'An error has occurred');
      return;
    }
  }
  try {
    const response: Awaited<ReturnType<typeof loginWithEmailAPI>> = yield call(
      loginWithEmailAPI,
      email,
      password,
    );
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      // maybe needs to check for steps first
      console.log(user.isGuest, user.accessToken);
      if (json.user.addresses.length === 0) {
        put(loginSuccess({accessToken: json.accessToken}));
        let locationPermission = checkPermission().then(res => res);
        if (locationPermission) {
          Geolocation.getCurrentPosition(
            async (position: any) => {
              const {latitude: lat, longitude: lng} = position.coords;
              put({
                type: REVERSE_GEOCODING_REQUEST,
                payload: {
                  lat,
                  lng,
                },
              });
              RootNavigation.navigate(Route.AddressScreen, {});
            },
            (error: any) => {
              console.error(error);
              RootNavigation.navigate(Route.AddressScreen, {});
            },
            {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
          );
        }
      }

      if (!user?.accessToken && user?.isGuest) {
        console.log('I AM RUN KJBNFKJBNKJB');
        yield put(
          loginSuccess({accessToken: json.accessToken, isGuest: false}),
        );

        RootNavigation.reset({
          index: 1,
          routes: [{name: 'tab'}],
        });
      } else {
        yield put(
          loginSuccess({accessToken: json.accessToken, isGuest: false}),
        );
      }

      return;
    }
    yield put(loginFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(loginFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchLogin() {
  yield takeLatest(LOGIN_REQUEST, loginSaga);
}
