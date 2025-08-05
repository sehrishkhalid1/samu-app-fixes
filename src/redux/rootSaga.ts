import {all, fork} from 'redux-saga/effects';
import {watchInit} from './app/sagas/initSaga';
import {watchSignUp} from './user/sagas/signUpSaga';
import {watchLogin} from './user/sagas/loginSaga';
import {watchPhoneConfirm} from './user/sagas/phoneConfirmSaga';
import {watchReverseGeocoding} from './user/sagas/reverseGeocodingSaga';
import {watchCreateAddress} from './user/sagas/createAddressSaga';
import {watchLogout} from './user/sagas/logoutSaga';
import {watchDeleteAccount} from './user/sagas/deleteAccountSaga';
import {watchLoginPhoneConfirm} from './user/sagas/loginPhoneConfirmSaga';
import {watchGetAddress} from './user/sagas/getAddressSaga';
import {watchEmailLogin} from './user/sagas/emailLoginSaga';
import {watchUpdateAddress} from './user/sagas/updateAddressSaga';
import {watchDeleteAddress} from './user/sagas/deleteAddressSaga';
import {watchGetCollections} from './category/sagas/getAllCollectionsSaga';
import {watchGetHomeSections} from './home/sagas/getHomeSectionsSaga';
import {watchGetExploreSections} from './home/sagas/getExploreSectionsSaga';
import {watchGetProductSearchSections} from './home/sagas/getProductSearchSaga';

export function* rootSaga() {
  yield all([
    fork(watchInit),
    fork(watchSignUp),
    fork(watchLogin),
    fork(watchEmailLogin),
    fork(watchPhoneConfirm),
    fork(watchLoginPhoneConfirm),
    fork(watchReverseGeocoding),
    fork(watchCreateAddress),
    fork(watchUpdateAddress),
    fork(watchDeleteAddress),
    fork(watchLogout),
    fork(watchDeleteAccount),
    fork(watchGetAddress),
    fork(watchGetCollections),
    fork(watchGetHomeSections),
    fork(watchGetExploreSections),
    fork(watchGetProductSearchSections),
  ]);
}
