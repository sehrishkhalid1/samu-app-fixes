import {
  call,
  CallEffect,
  put,
  PutEffect,
  select,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {
  deleteAddressFailure,
  deleteAddressSuccess,
  deleteUserAddress,
  updateAddressFailure,
  updateAddressSuccess,
} from '../slice';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {DeleteAddressResponseBody} from '../../../api/deleteAddressAPI/types';
import {deleteAddressAPI} from '../../../api/deleteAddressAPI';
import {DELETE_ADDRESS_REQUEST} from '../constants';
import {selectUserAddressById, selectUserUserAddresses} from '../selectors';
import {updateAddressAPI} from '../../../api/updateAddressAPI';
import {UpdateAddressResponseBody} from '../../../api/updateAddressAPI/types';

function* deleteAddressSaga({
  payload: {addressId, addressToDeleteIsPrimary},
}): Generator<
  | SelectEffect
  | PutEffect
  | CallEffect<DeleteAddressResponseBody | UpdateAddressResponseBody>,
  void,
  never
> {
  try {
    const response: Awaited<ReturnType<typeof deleteAddressAPI>> = yield call(
      deleteAddressAPI,
      addressId,
    );
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(deleteUserAddress(addressId));

      const addresses = yield select(selectUserUserAddresses);
      if (addressToDeleteIsPrimary && addresses.length > 0) {
        const {
          _id,
          name,
          street,
          unit,
          province,
          city,
          zip,
          country,
          geometry,
        } = yield select(state =>
          selectUserAddressById(state, addresses[0]._id),
        );
        try {
          const response: Awaited<ReturnType<typeof updateAddressAPI>> =
            yield call(
              updateAddressAPI,
              _id,
              name,
              true,
              street,
              unit,
              city,
              zip,
              province,
              country,
              geometry,
            );
          const json = yield response.json();
          if (
            'status' in response &&
            response.status >= 200 &&
            response.status < 300
          ) {
            yield put(updateAddressSuccess());
          } else {
            yield put(updateAddressFailure({message: json.message}));
          }
        } catch (error) {
          yield put(updateAddressFailure(error));
        }
      }

      yield put(deleteAddressSuccess());
      return;
    }
    yield put(deleteAddressFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(deleteAddressFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchDeleteAddress() {
  yield takeLatest(DELETE_ADDRESS_REQUEST, deleteAddressSaga);
}
