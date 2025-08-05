export interface Device {
  uuid: string;
  ip: string;
  ua: string;
}

export interface PhoneConfirmRequestBody {
  phone: string;
  code: string;
  uuid: string;
  device: Device;
}

export interface Address {
  _id: string;
  name: string;
  primary: boolean;
  street: string;
  street2: string;
  unit: string;
  city: string;
  zip: string;
  province: string;
  country: string;
  geometry: any;
}

export interface User {
  addresses: Address[];
  isSuspended: boolean;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: string;
  upstringdAt: string;
  id: string;
}

export interface PhoneConfirmResponseBody {
  accessToken: string;
  user: User;
}

export interface PhoneConfirmErrorBody {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type PhoneConfirmResponse =
  | PhoneConfirmResponseBody
  | PhoneConfirmErrorBody;
