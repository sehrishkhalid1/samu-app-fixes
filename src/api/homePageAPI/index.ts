import {APIMethods} from '../APIMethods';
import {APIRoutes} from '../APIRoutes';
import {apiHandler} from '../apiHandler';
import {GetHomeResponse} from './types';

export function getHomeSectionsAPI() {
  return apiHandler<GetHomeResponse>({
    method: APIMethods.GET,
    url: APIRoutes.User.homeData,
  });
}
