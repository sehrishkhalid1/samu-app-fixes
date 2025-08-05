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
  getExploreSectionsRequest,
  getExploreSectionsSuccess,
  getExploreSectionsFailure,
} from '../slice';
import {GET_EXPLORE_SECTIONS_REQUEST} from '../constants';
import {getExploreSectionsAPI} from 'src/api/explorePageAPI';
import {GetExploreResponse} from 'src/api/explorePageAPI/types';

function* getExploreSectionsSaga(): Generator<
  SelectEffect | PutEffect | CallEffect<GetExploreResponse>,
  void,
  never
> {
  try {
    yield put(getExploreSectionsRequest());
    const response: Awaited<ReturnType<typeof getExploreSectionsAPI>> =
      yield call(getExploreSectionsAPI);
    const json = yield response.json();
    if (
      'status' in response &&
      response.status >= 200 &&
      response.status < 300
    ) {
      yield put(getExploreSectionsSuccess({sections: json?.sections || []}));
      return;
    }
    yield put(getExploreSectionsFailure({message: json.message}));
    showToast('error', 'Error', json.message);
  } catch (error) {
    yield put(getExploreSectionsFailure(error));
    showToast('error', 'Error', 'An error has occurred');
  }
}

export function* watchGetExploreSections() {
  yield takeLatest(GET_EXPLORE_SECTIONS_REQUEST, getExploreSectionsSaga);
}
