import {User} from '../phoneConfirmAPI/types';

export interface LoginPhoneConfirmRequestBody {
  phone: string;
  code: string;
}

export interface LoginPhoneConfirmResponseBody {
  accessToken: string;
  user: User;
}

export interface LoginPhoneConfirmErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type LoginPhoneConfirmResponse =
  | LoginPhoneConfirmResponseBody
  | LoginPhoneConfirmErrorBody;
