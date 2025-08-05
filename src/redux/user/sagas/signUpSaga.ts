import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {SignUpResponse} from '../../../api/signUpAPI/types';
import {selectCreateAccountForm, selectUserUser} from '../selectors';
import {signUpAPI} from '../../../api/signUpAPI';
import {setUser, signUpFailure, signUpSuccess} from '../slice';
import * as RootNavigation from '../../../routes/RootNavigation';
import {Route} from '../../../routes/Route';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {SIGN_UP_REQUEST} from '../constants';
import {AuthenticationType} from '../initialState';

function* signUpSaga(): Generator<
  SelectEffect | PutEffect | CallEffect<SignUpResponse>,
  void,
  never
> {
  const {firstName, lastName, email, phone, password, confirmationPassword} =
    yield select(selectCreateAccountForm);
  const {phoneVerified} = select(selectUserUser);
  try {
    const response: Awaited<ReturnType<typeof signUpAPI>> = yield call(
      signUpAPI,
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmationPassword,
    );
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(signUpSuccess());
      yield put(setUser({authenticationType: AuthenticationType.Register}));
      RootNavigation.navigate(Route.PhoneVerificationStack, {
        screen: Route.PhoneNumberVerificationScreen,
      });
      return;
    }
    // if (json.message === 'Account already exists.' && !phoneVerified) {
    //   RootNavigation.push(Route.PhoneNumberVerificationScreen);
    //   return;
    // }
    yield put(signUpFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(signUpFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchSignUp() {
  yield takeLatest(SIGN_UP_REQUEST, signUpSaga);
}
