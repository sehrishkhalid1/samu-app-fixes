import {APIMethods} from '../APIMethods';
import {APIRoutes} from '../APIRoutes';
import {apiHandler} from '../apiHandler';
import {GetSearchResponse} from './types';

export function getProductSearchAPI(searchKey: string) {
  return apiHandler<GetSearchResponse>({
    method: APIMethods.GET,
    url: `${APIRoutes.User.searchProduct}${searchKey}`,
  });
}
