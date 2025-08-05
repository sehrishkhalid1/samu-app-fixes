import {APIMethods} from '../APIMethods';
import type {SignUpResponse} from './types';
import {APIRoutes} from '../APIRoutes';
import {apiHandler} from '../apiHandler';

export function signUpAPI(
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  password: string,
  confirmationPassword: string,
) {
  return apiHandler<SignUpResponse>({
    method: APIMethods.POST,
    url: APIRoutes.User.SignUp,
    body: {
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmationPassword,
    },
  });
}
