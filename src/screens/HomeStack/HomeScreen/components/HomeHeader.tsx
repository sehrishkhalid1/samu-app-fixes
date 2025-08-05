import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {colors} from 'src/theme/colors';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LogoSVG from 'assets/svg/LogoSVG';
import AddressBar from 'assets/svg/AddressBar';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {CustomText} from 'src/components/shared/CustomText';
import SearchBar from 'src/components/searchbar';
import {useNavigation} from '@react-navigation/native';
import {categoryResultScreenPushAction} from 'src/routes/navigationActionCreators';
import IonIcons from 'react-native-vector-icons/Ionicons';
import {useReduxSelector} from 'src/redux';
import {selectUser} from 'src/redux/user/selectors';
import {useDispatch} from 'react-redux';
import {setUser} from 'src/redux/user/slice';
import {GET_PRODUCT_SEARCH_REQUEST} from 'src/redux/home/constants';
import CrossSVG from 'assets/svg/CrossSVG';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';

interface HomeHeaderProps {
  onPressAddressBar?: () => void;
  selectedAddress?: any;
  inputDisable?: boolean;
}

const HomeHeader: React.FC<HomeHeaderProps> = props => {
  const {onPressAddressBar, selectedAddress, inputDisable} = props;
  const {top} = useSafeAreaInsets();
  const [searchValue, setSearchValue] = useState<string>('');
  const navigation = useNavigation();
  const userHasEdited = useRef(false);
  const user = useReduxSelector(selectUser);
  const dispatchStore = useDispatch();

  useEffect(() => {
    setSearchValue(user.searchKey);
  }, [user.searchKey]);

  useEffect(() => {
    if (userHasEdited.current) {
      const handler = setTimeout(() => {
        dispatchStore(setUser({searchKey: searchValue}));
        dispatchStore({type: GET_PRODUCT_SEARCH_REQUEST});
      }, 500);
      return () => clearTimeout(handler);
    }
  }, [searchValue, dispatchStore]);
  return (
    <View style={[styles.container, {paddingTop: top}]}>
      <LogoSVG />
      <TouchableOpacity
        style={{
          marginVertical: vs(7),
          paddingHorizontal: 10,
        }}
        onPress={onPressAddressBar}>
        <AddressBar />
        <View style={styles.addressContainer}>
          <MaterialIcons
            name="location-on"
            disabled
            color="white"
            size={scale(18)}
          />
          <View>
            <CustomText
              text={selectedAddress ?? 'Select your address'}
              variant="link"
              style={styles.addressText}
              numberOfLines={1}
            />
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.searchMainContiner}>
        <View style={styles.searchContainer}>
          <IonIcons
            name="search-outline"
            disabled
            color="#6B6B6B"
            size={scale(20)}
          />
          <SearchBar
            value={searchValue}
            onChangeText={(e: any) => {
              setSearchValue(e);
              userHasEdited.current = true;
            }}
            placeholder="Search Products"
            inputDisable={inputDisable}
            onFocus={
              inputDisable
                ? () => navigation.dispatch(categoryResultScreenPushAction())
                : null
            }
          />
          {searchValue ? (
            <CustomTouchableSVG
              onPress={() => {
                userHasEdited.current = true;
                dispatchStore(setUser({searchKey: ''}));
                setSearchValue('');
              }}
              containerStyle={styles.crossIcon}>
              <CrossSVG />
            </CustomTouchableSVG>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    height: vs(170),
    backgroundColor: colors.primaryGreen,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    padding: scale(20),
    alignItems: 'center',
  },
  addressContainer: {
    width: '95%',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    alignSelf: 'center',
    height: '100%',
  },
  addressText: {
    color: colors.white,
    marginLeft: 5,
  },
  searchMainContiner: {
    minHeight: 38,
    height: vs(32),
    width: '100%',
    backgroundColor: colors.white,
    paddingHorizontal: scale(12),
    borderRadius: moderateScale(25),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  crossIcon: {
    position: 'absolute',
    zIndex: 10,
    alignSelf: 'center',
    right: scale(10),
  },
});
