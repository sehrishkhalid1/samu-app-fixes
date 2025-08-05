export interface HomeState {
  homeSectionData: any;
  isHomeLoading: boolean;
  homeError: Error | null;

  // explore
  exploreSectionData: any;
  isExploreLoading: boolean;
  exploreError: Error | null;

  // search
  productSearchData: any;
  isProductSearchLoading: boolean;
  productSearchError: Error | null;
}
export const HomeInitialSate: HomeState = {
  homeSectionData: [],
  isHomeLoading: false,
  homeError: null,

  // explore
  exploreSectionData: [],
  isExploreLoading: false,
  exploreError: null,

  // search
  productSearchData: [],
  isProductSearchLoading: false,
  productSearchError: null,
};
