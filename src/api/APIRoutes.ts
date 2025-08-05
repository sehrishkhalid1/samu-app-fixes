import {BASE_URL} from '@env';
import {GOOGLE_MAPS_API_KEY} from 'src/redux/app/constants';

export const APIRoutes = {
  ThirdParty: {
    ReverseGeocode: `https://maps.googleapis.com/maps/api/geocode/json?latlng={lat},{lng}&key=${GOOGLE_MAPS_API_KEY}`,
  },
  User: {
    SignUp: `${BASE_URL}/user/auth/register`,
    LoginWithEmail: `${BASE_URL}/user/auth/login`,
    LoginWithPhone: `${BASE_URL}/user/auth/login/phone`,
    PhoneVerify: `${BASE_URL}/user/auth/phone-verify`,
    PhoneConfirm: `${BASE_URL}/user/auth/phone-confirm`,
    LoginPhoneConfirm: `${BASE_URL}/user/auth/login/phone-confirm`,
    Address: `${BASE_URL}/user/address`,
    UpdateAddress: `${BASE_URL}/user/address/:addressId`,
    ResetPassword: `${BASE_URL}/user/auth/reset-password`,
    UpdateDeleteAddress: `${BASE_URL}/user/address/:addressId`,
    ChangePassword: `${BASE_URL}/me/change-password`,
    Me: `${BASE_URL}/me`,
    Collections: `${BASE_URL}/user/collections`,
    BrowsePage: `${BASE_URL}/user/page/browse`,
    searchAll: `${BASE_URL}/user/search?keyword=`,
    homeData: `${BASE_URL}/user/page/home`,
    exploreData: `${BASE_URL}/user/page/explore`,
    searchProduct: `${BASE_URL}/user/search/product?keyword=`,
  },
};
