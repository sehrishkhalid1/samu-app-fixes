import {
  call,
  CallEffect,
  put,
  PutEffect,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {getAddressFailure, getAddressSuccess} from '../slice';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {GET_USER_ADDRESSES_REQUEST} from '../constants';
import {GetAddressResponse} from 'src/api/getAddressAPI/types';
import {getAddressAPI} from '../../../api/getAddressAPI';

function* getAddressSaga(): Generator<
  SelectEffect | PutEffect | CallEffect<GetAddressResponse>,
  void,
  never
> {
  try {
    const response: Awaited<ReturnType<typeof getAddressAPI>> = yield call(
      getAddressAPI,
    );
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(getAddressSuccess({addresses: json?.addresses || []}));
      return;
    }
    yield put(getAddressFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(getAddressFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchGetAddress() {
  yield takeLatest(GET_USER_ADDRESSES_REQUEST, getAddressSaga);
}
