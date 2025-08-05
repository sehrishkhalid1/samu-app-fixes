import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {Device, PhoneConfirmResponse} from '../../../api/phoneConfirmAPI/types';
import * as RootNavigation from '../../../routes/RootNavigation';
import {Route} from '../../../routes/Route';
import {selectCreateAccountForm, selectUser} from '../selectors';
import {phoneConfirmAPI} from '../../../api/phoneConfirmAPI';
import {phoneConfirmFailure, phoneConfirmSuccess, setUser} from '../slice';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {PHONE_CONFIRM_REQUEST} from '../constants';
import {getDeviceObj} from '../../../utils';
import {getOwnAccountAPI} from '../../../api/getOwnAccountAPI';
import {GetOwnAccountResponse} from '../../../api/getOwnAccountAPI/types';

function* phoneConfirmSaga({
  payload: {code},
}): Generator<
  | SelectEffect
  | PutEffect
  | CallEffect<PhoneConfirmResponse | Device | GetOwnAccountResponse>,
  void,
  never
> {
  const {phone} = yield select(selectCreateAccountForm);
  const {uuid, resetPasswordRequested} = yield select(selectUser);
  const device = yield call(getDeviceObj);
  try {
    const response: Awaited<ReturnType<typeof phoneConfirmAPI>> = yield call(
      phoneConfirmAPI,
      phone,
      '12345',
      uuid,
      device,
    );
    const json: PhoneConfirmResponse = yield response.json();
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

      if (resetPasswordRequested) {
        RootNavigation.navigate(Route.AuthStack, {
          screen: Route.ResetPasswordScreen,
        });
      }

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
      return;
    }
    yield put(phoneConfirmFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(phoneConfirmFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchPhoneConfirm() {
  yield takeLatest(PHONE_CONFIRM_REQUEST, phoneConfirmSaga);
}
