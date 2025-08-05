import {Address} from '../phoneConfirmAPI/types';

export interface GetAddressResponseBody {
  addresses: Address[];
}

export interface GetAddressErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type GetAddressResponse = GetAddressResponseBody | GetAddressErrorBody;
