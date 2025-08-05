import {createSlice} from '@reduxjs/toolkit';
import {HomeInitialSate} from './initialState';
import {
  getHomeSectionsRequestReducer,
  getHomeSectionsSuccessReducer,
  getHomeSectionsFailureReducer,
  getExploreSectionsRequestReducer,
  getExploreSectionsSuccessReducer,
  getExploreSectionsFailureReducer,
  getProductSearchRequestReducer,
  getProductSearchSuccessReducer,
  getProductSearchFailureReducer,
} from './reducers';
import {HOME} from './constants';

export const homeSlice = createSlice({
  name: HOME,
  initialState: HomeInitialSate,
  reducers: {
    getHomeSectionsRequest: getHomeSectionsRequestReducer,
    getHomeSectionsSuccess: getHomeSectionsSuccessReducer,
    getHomeSectionsFailure: getHomeSectionsFailureReducer,
    getExploreSectionsRequest: getExploreSectionsRequestReducer,
    getExploreSectionsSuccess: getExploreSectionsSuccessReducer,
    getExploreSectionsFailure: getExploreSectionsFailureReducer,
    getProductSearchRequest: getProductSearchRequestReducer,
    getProductSearchSuccess: getProductSearchSuccessReducer,
    getProductSearchFailure: getProductSearchFailureReducer,
  },
});

export const {
  getHomeSectionsRequest,
  getHomeSectionsSuccess,
  getHomeSectionsFailure,
  getExploreSectionsRequest,
  getExploreSectionsSuccess,
  getExploreSectionsFailure,
  getProductSearchRequest,
  getProductSearchSuccess,
  getProductSearchFailure,
} = homeSlice.actions;
export default homeSlice.reducer;
