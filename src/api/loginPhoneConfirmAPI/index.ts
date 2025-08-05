import {APIMethods} from '../APIMethods';
import type {LoginPhoneConfirmResponse} from './types';
import {APIRoutes} from '../APIRoutes';
import {apiHandler} from '../apiHandler';
import type {Device} from '../phoneConfirmAPI/types';

export function loginPhoneConfirmAPI(
  phone: string,
  code: string,
  uuid: string,
  device: Device,
) {
  return apiHandler<LoginPhoneConfirmResponse>({
    method: APIMethods.POST,
    url: APIRoutes.User.LoginPhoneConfirm,
    body: {
      phone,
      code,
      uuid,
      device,
    },
  });
}
