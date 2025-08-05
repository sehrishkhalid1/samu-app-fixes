import {http, HttpResponse} from 'msw';
import {APIRoutes} from '../api/APIRoutes';
import {SignUpRequestBody, SignUpResponse} from '../api/signUpAPI/types';
import {db} from './db';
import {
  GetOwnAccountResponse,
  GetOwnAccountResponseBody,
} from '../api/getOwnAccountAPI/types';

export const handlers = [
  http.post<SignUpRequestBody, SignUpResponse>(APIRoutes.User.SignUp, req => {
    const user = db.user.create();
    return HttpResponse.json({
      data: {message: 'success'},
    });
  }),
  http.get<never, GetOwnAccountResponse>(APIRoutes.User.Me, req => {
    // const account: GetOwnAccountResponseBody = db.account.create();
    const account: GetOwnAccountResponseBody = {
      id: 'asdfasdf',
      email: 'json@gmail.com',
      firstName: 'json',
      lastName: 'samp',
      phone: '12345678900',
      emailVerified: false,
      phoneVerified: true,
    };
    return HttpResponse.json(account);
  }),
];
