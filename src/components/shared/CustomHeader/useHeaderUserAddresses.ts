import {useCallback, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {selectUserUserAddresses} from '../../../redux/user/selectors';
import {
  GET_USER_ADDRESSES_REQUEST,
  UPDATE_ADDRESS_REQUEST,
} from '../../../redux/user/constants';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {setCreateAccountForm, setUserAddress} from '../../../redux/user/slice';
import {Route} from '../../../routes/Route';
import {HomeStackNavigation} from 'src/routes/HomeStack';
import {useReduxSelector} from 'src/redux';
import {Alert} from 'react-native';

export function useHeaderUserAddresses(
  shouldGetUserAddresses: boolean = false,
) {
  const user = useReduxSelector(str => str.user);
  const [addressModalVisible, setAddressModalVisible] =
    useState<boolean>(false);

  const addresses = useSelector(selectUserUserAddresses);
  const defaultAddress = addresses.length
    ? addresses[addresses.length - 1]._id
    : null;

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    defaultAddress,
  );

  useEffect(() => {
    if (selectedAddressId == null) {
      setSelectedAddressId(defaultAddress);
    }
  }, [defaultAddress, selectedAddressId]);

  const dispatchStore = useDispatch();

  const navigation = useNavigation<HomeStackNavigation>();

  const getUserAddresses = useCallback(() => {
    dispatchStore({type: GET_USER_ADDRESSES_REQUEST});
  }, [dispatchStore]);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (shouldGetUserAddresses !== undefined && shouldGetUserAddresses) {
      getUserAddresses();
    }
  }, [getUserAddresses, isFocused, shouldGetUserAddresses]);

  useEffect(() => {
    if (addresses !== undefined) {
      addresses.some(({_id, primary}) => {
        if (primary) {
          setSelectedAddressId(_id);
          return true;
        }
        return false;
      });
    }
  }, [addresses]);

  const onSelectedAddressChange = useCallback(
    (selectedId: string) => {
      if (selectedId !== selectedAddressId && selectedAddressId !== null) {
        dispatchStore(setUserAddress({_id: selectedAddressId, primary: false}));
        dispatchStore({
          type: UPDATE_ADDRESS_REQUEST,
          payload: {addressId: selectedAddressId},
        });
        setSelectedAddressId(selectedId);
        dispatchStore(setUserAddress({_id: selectedId, primary: true}));
        dispatchStore({
          type: UPDATE_ADDRESS_REQUEST,
          payload: {addressId: selectedId},
        });
      }
    },
    [dispatchStore, selectedAddressId],
  );

  const onAddNewAddressPress = useCallback(() => {
    setAddressModalVisible(false);
    setTimeout(() => {
      if (!user.accessToken) {
        return Alert.alert(
          'UnAuthorized',
          'You need to login or create account to add address',
          [
            {text: 'OK', onPress: () => {}},
            {
              text: 'Login/Create Account',
              onPress: () => {
                dispatchStore(setCreateAccountForm({isGuest: false}));
              },
            },
          ],
        );
      }
      navigation.navigate(Route.AddressScreen, {createFromAccount: true});
    }, 400);
  }, [navigation]);

  return {
    addresses,
    selectedAddressId,
    onSelectedAddressChange,
    addressModalVisible,
    setAddressModalVisible,
    onAddNewAddressPress,
  };
}
