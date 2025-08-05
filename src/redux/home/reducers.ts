import type {CaseReducer, PayloadAction} from '@reduxjs/toolkit';
import {HomeState} from './initialState';

export const getHomeSectionsRequestReducer: CaseReducer<
  HomeState,
  PayloadAction<undefined>
> = state => {
  state.isHomeLoading = true;
};

export const getHomeSectionsSuccessReducer: CaseReducer<
  HomeState,
  PayloadAction<any>
> = (state: HomeState, {payload}) => {
  state.isHomeLoading = false;
  state.homeSectionData = [...payload.sections];
};

export const getHomeSectionsFailureReducer: CaseReducer<
  HomeState,
  PayloadAction<any | Error>
> = (state, {payload}) => {
  state.isHomeLoading = false;
  state.homeError = payload;
};

// Explore
export const getExploreSectionsRequestReducer: CaseReducer<
  HomeState,
  PayloadAction<undefined>
> = state => {
  state.isExploreLoading = true;
};

export const getExploreSectionsSuccessReducer: CaseReducer<
  HomeState,
  PayloadAction<any>
> = (state: HomeState, {payload}) => {
  state.isExploreLoading = false;
  state.exploreSectionData = [...payload.sections];
};

export const getExploreSectionsFailureReducer: CaseReducer<
  HomeState,
  PayloadAction<any | Error>
> = (state, {payload}) => {
  state.isExploreLoading = false;
  state.exploreError = payload;
};

// Product Search
export const getProductSearchRequestReducer: CaseReducer<
  HomeState,
  PayloadAction<undefined>
> = state => {
  state.isProductSearchLoading = true;
};

export const getProductSearchSuccessReducer: CaseReducer<
  HomeState,
  PayloadAction<any>
> = (state: HomeState, {payload}) => {
  state.isProductSearchLoading = false;
  state.productSearchData = [...payload.productSearchData];
};

export const getProductSearchFailureReducer: CaseReducer<
  HomeState,
  PayloadAction<any | Error>
> = (state, {payload}) => {
  state.isProductSearchLoading = false;
  state.productSearchError = payload;
};