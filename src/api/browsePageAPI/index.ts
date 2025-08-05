import {APIMethods} from '../APIMethods';
import {BrowsePageResponseBody} from './types';
import {APIRoutes} from '../APIRoutes';
import {apiHandler} from '../apiHandler';

export function browsePageAPI() {
  return apiHandler<BrowsePageResponseBody>({
    method: APIMethods.GET,
    url: APIRoutes.User.BrowsePage,
  });
}
