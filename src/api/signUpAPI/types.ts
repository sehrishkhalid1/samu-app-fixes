export interface SignUpRequestBody {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmationPassword: string;
  isGuest?: boolean;
}

export interface SignUpData {
  message: string;
}

export interface SignUpError {
  code?: string;
  status?: number;
  name?: string;
  message: string;
}

export type SignUpResponse = SignUpData | SignUpError;
