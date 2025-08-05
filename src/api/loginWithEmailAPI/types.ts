import {SignUpRequestBody} from '../signUpAPI/types';

export type LoginWithEmailRequestBody = Pick<
  SignUpRequestBody,
  'email' & 'password'
>;

export interface LoginWithEmailResponseBody {
  accessToken: string;
  isGuest?: boolean;
}

export interface LoginWithEmailErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type LoginWithEmailResponse =
  | LoginWithEmailResponseBody
  | LoginWithEmailErrorBody;
