import {Address} from '../phoneConfirmAPI/types';

export interface UpdateAddressResponseBody extends Address {}

export interface UpdateAddressErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type UpdateAddressResponse =
  | UpdateAddressResponseBody
  | UpdateAddressErrorBody;
