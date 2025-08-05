export interface GetOwnAccountResponseBody {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  emailVerified: boolean;
  phoneVerified: boolean;
}

export interface DeleteAccountErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type GetOwnAccountResponse =
  | GetOwnAccountResponseBody
  | DeleteAccountErrorBody;
