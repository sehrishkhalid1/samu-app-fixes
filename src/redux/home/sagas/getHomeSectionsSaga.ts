import {
  call,
  CallEffect,
  put,
  PutEffect,
  SelectEffect,
  takeLatest,
} from 'redux-saga/effects';
import {showToast} from '../../../components/shared/CustomToast/toastUtils';
import {
  getHomeSectionsSuccess,
  getHomeSectionsFailure,
  getHomeSectionsRequest,
} from '../slice';
import {GET_HOME_SECTIONS_REQUEST} from '../constants';
import {getHomeSectionsAPI} from 'src/api/homePageAPI';
import {GetHomeResponse} from 'src/api/homePageAPI/types';

function* getHomeSectionsSaga(): Generator<
  SelectEffect | PutEffect | CallEffect<GetHomeResponse>,
  void,
  never
> {
  try {
    yield put(getHomeSectionsRequest());
    const response: Awaited<ReturnType<typeof getHomeSectionsAPI>> = yield call(
      getHomeSectionsAPI,
    );
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(getHomeSectionsSuccess({sections: json?.sections || []}));
      return;
    }
    yield put(getHomeSectionsFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(getHomeSectionsFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchGetHomeSections() {
  yield takeLatest(GET_HOME_SECTIONS_REQUEST, getHomeSectionsSaga);
}
