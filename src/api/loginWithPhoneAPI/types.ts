export interface LoginWithPhoneRequestBody {
  phone: string;
}

export interface LoginWithPhoneResponseBody {
  message: string;
  uuid: string;
}

export interface LoginWithPhoneErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type LoginWithPhoneResponse =
  | LoginWithPhoneResponseBody
  | LoginWithPhoneErrorBody;
