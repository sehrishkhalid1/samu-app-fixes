import {SignUpRequestBody} from '../../api/signUpAPI/types';
import {LoginWithEmailResponseBody} from '../../api/loginWithEmailAPI/types';
import {Address, User} from '../../api/phoneConfirmAPI/types';

export enum AuthenticationType {
  Register = 'register',
  EmailLogin = 'emailLogin',
  PhoneLogin = 'phoneLogin',
}

export interface UserState
  extends SignUpRequestBody,
    LoginWithEmailResponseBody {
  uuid: string;
  user: User;
  addressForm: Omit<Address, '_id'>;
  id: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  isLoggedIn: boolean;
  authenticationType: AuthenticationType | undefined;
  updateDone: boolean;
  deleteDone: boolean;
  verifiedPhone: string;
  resetPasswordRequested: string | boolean;
  isLoading: boolean;
  searchKey: string;
  error: Error | null;
  isGuest: boolean;
}

export const addressInitialState = {
  name: '',
  primary: false,
  street: '',
  street2: '',
  unit: '',
  city: '',
  zip: '',
  province: '',
  country: '',
  geometry: '',
};

export const userInitialState: UserState = {
  id: '',
  uuid: '',
  user: {
    addresses: [],
    isSuspended: false,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    emailVerified: false,
    phoneVerified: false,
    createdAt: new Date().toISOString(),
    upstringdAt: new Date().toISOString(),
    id: '',
  },
  addressForm: {...addressInitialState},
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  emailVerified: false,
  phoneVerified: false,
  password: '',
  confirmationPassword: '',
  accessToken: '',
  isLoggedIn: false,
  authenticationType: undefined,
  updateDone: false,
  deleteDone: false,
  verifiedPhone: '',
  resetPasswordRequested: false,
  isLoading: false,
  searchKey: '',
  error: null,
  isGuest: false,
};
