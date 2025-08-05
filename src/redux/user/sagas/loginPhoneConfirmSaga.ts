import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import * as RootNavigation from '../../../routes/RootNavigation';
import {Route} from '../../../routes/Route';
import {selectCreateAccountForm, selectUser} from '../selectors';
import {phoneConfirmFailure, phoneConfirmSuccess, setUser} from '../slice';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {LOGIN_PHONE_CONFIRM_REQUEST} from '../constants';
import {LoginPhoneConfirmResponse} from '../../../api/loginPhoneConfirmAPI/types';
import {loginPhoneConfirmAPI} from '../../../api/loginPhoneConfirmAPI';
import {getOwnAccountAPI} from '../../../api/getOwnAccountAPI';
import {getDeviceObj} from '../../../utils';
import {Device} from '../../../api/phoneConfirmAPI/types';
import {GetOwnAccountResponse} from '../../../api/getOwnAccountAPI/types';

function* loginPhoneConfirmSaga({
  payload: {code},
}): Generator<
  | SelectEffect
  | PutEffect
  | CallEffect<LoginPhoneConfirmResponse | Device | GetOwnAccountResponse>,
  void,
  never
> {
  const {phone} = yield select(selectCreateAccountForm);
  const {uuid} = yield select(selectUser);
  const device = yield call(getDeviceObj);
  try {
    const response: Awaited<ReturnType<typeof loginPhoneConfirmAPI>> =
      yield call(loginPhoneConfirmAPI, phone, '12345', uuid, device);
    console.log('response', response);
    const json: LoginPhoneConfirmResponse = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(
        phoneConfirmSuccess({
          user: json.user,
          accessToken: json.accessToken,
          phone,
        }),
      );

      try {
        const response: Awaited<ReturnType<typeof getOwnAccountAPI>> =
          yield call(getOwnAccountAPI);
        const json = yield response.json();
        if (
          'status' in response &&
          response.status >= 200 &&
          response.status < 300
        ) {
          setUser({
            id: json?.id || '',
            firstName: json?.firstName || '',
            lastName: json?.lastName || '',
            email: json?.email || '',
            phone: json?.phone || '',
            emailVerified: !!json?.emailVerified,
            phoneVerified: !!json?.phoneVerified,
          });
        } else {
          showToast('error', 'Error', json.message);
        }
      } catch (error) {
        showToast('error', 'Error', 'An error has occurred');
      }

      RootNavigation.navigate(Route.BottomStack, {});
      return;
    }
    yield put(phoneConfirmFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(phoneConfirmFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchLoginPhoneConfirm() {
  yield takeLatest(LOGIN_PHONE_CONFIRM_REQUEST, loginPhoneConfirmSaga);
}
