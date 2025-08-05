import React from 'react';
import {ScrollView, StyleSheet, View, ViewStyle} from 'react-native';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {colors} from '../../../theme/colors';
import {CustomStatusBar} from '../../../components/shared/CustomStatusBar';
import {tabData} from './pageContentData';
import {ShopProductsCard} from 'src/components/pageSections/ShopProductsCard';
import {FilterTabsBoard} from '../../../components/pageSections/FilterTabsBoard';
import {useSelector} from 'react-redux';
import {selectUser} from '../../../redux/user/selectors';

import {
  selectProductSearch,
  selectProductSearchIsLoading,
} from 'src/redux/home/selectors';
import {CustomSkeletonLoader} from 'src/components/shared/CustomSkeletonLoader';
import {CustomText} from 'src/components/shared/CustomText';
import {
  heightPercentageScale,
  widthPercentageScale,
} from 'src/theme/dimensions';
import HomeHeader from 'src/screens/HomeStack/HomeScreen/components/HomeHeader';
import {useHeaderUserAddresses} from 'src/components/shared/CustomHeader/useHeaderUserAddresses';
import SelectAddressModal from 'src/screens/HomeStack/HomeScreen/components/SelectAddressModal';
interface Styles {
  container: ViewStyle;
  mainContainer: ViewStyle;
  card: ViewStyle;
  tabContainer: ViewStyle;
  loadingContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.grey,
  },
  mainContainer: {
    flex: 1,
  },
  card: {
    backgroundColor: colors.white,
    marginTop: heightPercentageScale(1.2),
  },
  tabContainer: {
    marginTop: heightPercentageScale(1.2),
    paddingHorizontal: widthPercentageScale(3),
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});
export default function CategoryResultScreen() {
  const user = useSelector(selectUser);
  const productSearchData = useSelector(selectProductSearch);
  const isProductSearchDataLoad = useSelector(selectProductSearchIsLoading);
  const onTabChange = (tabValue: string) => {
    console.log(tabValue);
  };
  const {
    addresses,
    selectedAddressId,
    onSelectedAddressChange,
    addressModalVisible,
    setAddressModalVisible,
    onAddNewAddressPress,
  } = useHeaderUserAddresses(true);
  return (
    <View style={styles.container}>
      <HomeHeader
        onPressAddressBar={() => setAddressModalVisible(true)}
        selectedAddress={
          addresses.find(adr => adr._id === selectedAddressId)?.street
        }
      />
      <SelectAddressModal
        isVisible={addressModalVisible}
        setVisible={setAddressModalVisible}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        onSelectedAddressChange={onSelectedAddressChange}
        onAddNewAddressPress={onAddNewAddressPress}
      />
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        style={styles.mainContainer}>
        <View style={styles.tabContainer}>
          <FilterTabsBoard tabs={tabData} onChange={onTabChange} />
        </View>

        {isProductSearchDataLoad ? (
          <CustomSkeletonLoader />
        ) : productSearchData?.length ? (
          productSearchData?.map((item: any, index: number) => (
            <View key={index} style={styles.card}>
              <ShopProductsCard item={item} />
            </View>
          ))
        ) : (
          <View style={styles.loadingContainer}>
            <CustomText
              text={'No Result Found'}
              variant="h4"
              textColor={colors.darkGreen}
              numberOfLines={1}
              style={{lineHeight: 0}}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}
