import {APIMethods} from '../APIMethods';
import {APIRoutes} from '../APIRoutes';
import {apiHandler} from '../apiHandler';
import {GetAllCollectionsResponse} from './types';

export function getAllCollectionsAPI() {
  return apiHandler<GetAllCollectionsResponse>({
    method: APIMethods.GET,
    url: APIRoutes.User.Collections,
  });
}
