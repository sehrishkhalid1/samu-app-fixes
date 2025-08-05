import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {UPDATE_ADDRESS_REQUEST} from '../constants';
import {updateAddressAPI} from '../../../api/updateAddressAPI';
import {UpdateAddressResponse} from '../../../api/updateAddressAPI/types';
import {selectUserAddressById} from '../selectors';
import {updateAddressFailure, updateAddressSuccess} from '../slice';

function* updateAddressSaga({
  payload: {addressId},
}): Generator<
  SelectEffect | PutEffect | CallEffect<UpdateAddressResponse>,
  void,
  never
> {
  const {_id, primary, street, unit, province, city, zip, country} =
    yield select(state => selectUserAddressById(state, addressId));
  try {
    const response: Awaited<ReturnType<typeof updateAddressAPI>> = yield call(
      updateAddressAPI,
      _id,
      '',
      primary,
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
      yield put(updateAddressSuccess());
      showToast('success', json.message, 'The address has been updated');
      return;
    }
    yield put(updateAddressFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(updateAddressFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchUpdateAddress() {
  yield takeLatest(UPDATE_ADDRESS_REQUEST, updateAddressSaga);
}
