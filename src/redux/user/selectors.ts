import type {RootState} from '../index';

export const selectUser = (state: RootState) => state.user;

export const selectUserUser = (state: RootState) => state.user.user;

export const selectUserUserAddresses = (state: RootState) =>
  state.user.user.addresses;

export const selectUserAddressById = (state: RootState, addressId: string) =>
  state.user.user.addresses.find(({_id}) => _id === addressId);

export const selectCreateAccountForm = (state: RootState) => ({
  firstName: state.user.firstName,
  lastName: state.user.lastName,
  email: state.user.email,
  phone: state.user.phone,
  password: state.user.password,
  confirmationPassword: state.user.confirmationPassword,
});

export const selectCreateAddressForm = (state: RootState) =>
  state.user.addressForm;

export const selectUpdateDone = (state: RootState) => state.user.updateDone;

export const selectDeleteDone = (state: RootState) => state.user.deleteDone;

export const selectAccessToken = (state: RootState) => state.user.accessToken;

export const selectUserIsLoggedIn = (state: RootState) => state.user.isLoggedIn;

export const selectAuthenticationType = (state: RootState) =>
  state.user.authenticationType;

export const selectUserIsOnboard = (state: RootState) =>
  state.settings.isOnBoard;

export const selectVerifiedPhone = (state: RootState) =>
  state.user.verifiedPhone;

export const selectUserIsLoading = (state: RootState) => state.user.isLoading;

export const selectUserError = (state: RootState) => state.user.error;
