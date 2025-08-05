export interface DeleteAccountResponseBody {
  message: string;
}

export interface DeleteAccountErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type DeleteAccountResponse =
  | DeleteAccountResponseBody
  | DeleteAccountErrorBody;
