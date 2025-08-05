export interface PhoneVerifyRequestBody {
  phone: string;
}

export interface PhoneVerifyResponseBody {
  message: string;
  uuid: string;
}

export interface PhoneVerifyErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type PhoneVerifyResponse =
  | PhoneVerifyResponseBody
  | PhoneVerifyErrorBody;
