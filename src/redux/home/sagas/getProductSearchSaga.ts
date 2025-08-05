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
import {
  getProductSearchSuccess,
  getProductSearchFailure,
  getProductSearchRequest,
} from '../slice';
import {GET_PRODUCT_SEARCH_REQUEST} from '../constants';
import {getProductSearchAPI} from 'src/api/getProductSearchAPI';
import {selectUser} from 'src/redux/user/selectors';
import {GetSearchResponse} from 'src/api/getProductSearchAPI/types';

function* getProductSearchSaga(): Generator<
  SelectEffect | PutEffect | CallEffect<GetSearchResponse>,
  void,
  never
> {
  const {searchKey} = yield select(selectUser);

  try {
    yield put(getProductSearchRequest());
    const response: Awaited<ReturnType<typeof getProductSearchAPI>> =
      yield call(getProductSearchAPI, searchKey);
    const json = yield response.json();
    console.log('JSON', json);
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(getProductSearchSuccess({productSearchData: json || []}));
      return;
    }
    yield put(getProductSearchFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(getProductSearchFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchGetProductSearchSections() {
  yield takeLatest(GET_PRODUCT_SEARCH_REQUEST, getProductSearchSaga);
}
