export interface DeleteAddressResponseBody {
  message: string;
}

export interface DeleteAddressErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type DeleteAddressResponse =
  | DeleteAddressResponseBody
  | DeleteAddressErrorBody;
