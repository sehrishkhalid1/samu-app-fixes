import type {RootState} from '../index';

export const selectHomeSections = (state: RootState) =>
  state.home.homeSectionData;

export const selectHomeSectionsIsLoading = (state: RootState) =>
  state.home.isHomeLoading;

export const selectHomeSectionsError = (state: RootState) =>
  state.home.homeError;

// explore
export const selectExploreSections = (state: RootState) =>
  state.home.exploreSectionData;

export const selectExploreSectionsIsLoading = (state: RootState) =>
  state.home.isExploreLoading;

export const selectExploreSectionsError = (state: RootState) =>
  state.home.exploreError;

// search
export const selectProductSearch = (state: RootState) =>
  state.home.productSearchData;

export const selectProductSearchIsLoading = (state: RootState) =>
  state.home.isProductSearchLoading;

export const selectProductSearchError = (state: RootState) =>
  state.home.productSearchError;
