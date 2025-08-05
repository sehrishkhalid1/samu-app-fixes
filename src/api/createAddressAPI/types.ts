export interface CreateAddressRequestBody {
  name: string;
  primary: boolean;
  street: string;
  unit: string;
  city: string;
  zip: string;
  province: string;
  country: string;
  geometry: string;
}

export interface CreateAddressResponseBody {
  message: string;
}

export interface CreateAddressErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type CreateAddressResponse =
  | CreateAddressResponseBody
  | CreateAddressErrorBody;
