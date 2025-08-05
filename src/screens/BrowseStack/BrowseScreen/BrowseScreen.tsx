import React, {useCallback, useEffect} from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomText} from '../../../components/shared/CustomText';
import {colors} from '../../../theme/colors';
import {useDispatch, useSelector} from 'react-redux';
import {CustomStatusBar} from '../../../components/shared/CustomStatusBar';
import {useHeaderUserAddresses} from '../../../components/shared/CustomHeader/useHeaderUserAddresses';
import {selectUser} from '../../../redux/user/selectors';
import {
  heightPercentageScale,
  widthPercentageScale,
} from 'src/theme/dimensions';
import {
  selectExploreSections,
  selectExploreSectionsIsLoading,
} from 'src/redux/home/selectors';
import {GET_EXPLORE_SECTIONS_REQUEST} from 'src/redux/home/constants';
import BrowseCard from 'src/components/pageSections/BrowseCard';
import ExploreCard from 'src/components/pageSections/ExploreCard';
import HomeHeader from 'src/screens/HomeStack/HomeScreen/components/HomeHeader';
import SelectAddressModal from 'src/screens/HomeStack/HomeScreen/components/SelectAddressModal';

interface Styles {
  container: ViewStyle;
  mainContainer: ViewStyle;
  browseTitle: TextStyle;
  browseContainer: ViewStyle;
  loadingContainer: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  mainContainer: {
    flex: 1,
    paddingTop: heightPercentageScale(1),
    paddingHorizontal: widthPercentageScale(2),
  },
  browseTitle: {
    marginStart: widthPercentageScale(2),
    color: colors.darkGreen,
    marginTop: heightPercentageScale(2),
    fontSize: widthPercentageScale(7.4),
  },
  browseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default function BrowseScreen() {
  const user = useSelector(selectUser);
  const dispatchStore = useDispatch();

  const exploreSections = useSelector(selectExploreSections);
  const exploreSectionsLoading = useSelector(selectExploreSectionsIsLoading);

  useEffect(() => {
    dispatchStore({type: GET_EXPLORE_SECTIONS_REQUEST});
  }, [dispatchStore]);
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
      <StatusBar barStyle="light-content" />
      <HomeHeader
        onPressAddressBar={() => setAddressModalVisible(true)}
        selectedAddress={
          addresses.find(adr => adr._id === selectedAddressId)?.street
        }
        inputDisable={true}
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
        style={styles.mainContainer}
        contentContainerStyle={{flexGrow: 1}}>
        {exploreSectionsLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size={'small'} color={colors.darkGreen} />
          </View>
        ) : exploreSections?.length ? (
          exploreSections.map((item: any, index: number) => {
            return (
              <View key={index}>
                {item?.items?.length ? (
                  <CustomText
                    text={item?.title}
                    variant="h2"
                    style={styles.browseTitle}
                  />
                ) : null}
                <View style={styles.browseContainer}>
                  {item?.items?.length
                    ? item?.items?.map((exploreItem: any, i: number) => {
                        return item?.style === 'icon' ? (
                          <BrowseCard item={exploreItem} />
                        ) : (
                          <ExploreCard item={exploreItem} />
                        );
                      })
                    : null}
                </View>
              </View>
            );
          })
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
