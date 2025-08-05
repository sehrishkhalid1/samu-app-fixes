import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {selectCreateAddressForm} from '../selectors';
import {
  createAddressFailure,
  createAddressSuccess,
  resetCreateAddressForm,
} from '../slice';
import * as RootNavigation from '../../../routes/RootNavigation';
import {Route} from '../../../routes/Route';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {CREATE_ADDRESS_REQUEST} from '../constants';
import {CreateAddressResponse} from '../../../api/createAddressAPI/types';
import {createAddressAPI} from '../../../api/createAddressAPI';

function* createAddressSaga({
  payload: {createFromAccount = false},
}): Generator<
  SelectEffect | PutEffect | CallEffect<CreateAddressResponse>,
  void,
  never
> {
  const {street, unit, province, city, zip, country} = yield select(
    selectCreateAddressForm,
  );
  try {
    const response: Awaited<ReturnType<typeof createAddressAPI>> = yield call(
      createAddressAPI,
      '',
      true,
      street,
      unit,
      city,
      zip,
      province,
      country,
      '',
    );
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(createAddressSuccess());
      showToast('success', json.message, 'The address has been added');
      if (createFromAccount) {
        yield put(resetCreateAddressForm());
        RootNavigation.goBack();
      } else {
        yield put(resetCreateAddressForm());
        RootNavigation.reset({
          index: 1,
          routes: [
            {
              name: Route.BottomStack,
            },
          ],
        });
      }
      return;
    }
    yield put(createAddressFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(createAddressFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchCreateAddress() {
  yield takeLatest(CREATE_ADDRESS_REQUEST, createAddressSaga);
}
