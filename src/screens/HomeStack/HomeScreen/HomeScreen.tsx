import RightArrowSVG from 'assets/svg/RightArrowSVG';
import React, {useEffect, useReducer} from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import CategoryCard from 'src/components/pageSections/CategoryCard';
import ChipCard from 'src/components/pageSections/ChipCard';
import StoreCard from 'src/components/pageSections/StoreCard';
import {CustomText} from 'src/components/shared/CustomText';
import {GET_HOME_SECTIONS_REQUEST} from 'src/redux/home/constants';
import {
  selectHomeSections,
  selectHomeSectionsIsLoading,
} from 'src/redux/home/selectors';
import {
  heightPercentageScale,
  widthPercentageScale,
} from 'src/theme/dimensions';
import {useLocation} from 'src/utils/hooks/useLocation';
import {useHeaderUserAddresses} from '../../../components/shared/CustomHeader/useHeaderUserAddresses';
import {CustomStatusBar} from '../../../components/shared/CustomStatusBar';
import {colors} from '../../../theme/colors';
import HomeHeader from './components/HomeHeader';
import SelectAddressModal from './components/SelectAddressModal';
import {useReduxSelector} from 'src/redux';
interface Styles {
  container: ViewStyle;
  mainContainer: ViewStyle;
  storeTitleContainer: ViewStyle;
  storeTitle: TextStyle;
  moreButton: ViewStyle;
  loadingContainer: ViewStyle;
  storeTitleMoreButton: ViewStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: colors.grey,
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: widthPercentageScale(2),
  },

  storeTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: heightPercentageScale(2),
    paddingHorizontal: widthPercentageScale(2),
  },
  storeTitle: {
    lineHeight: 0,
    fontSize: widthPercentageScale(5.1),
  },
  storeTitleMoreButton: {
    lineHeight: 0,
    fontSize: widthPercentageScale(3.8),
  },
  moreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
});

export default function HomeScreen() {
  const dispatchStore = useDispatch();

  const homeSections = useSelector(selectHomeSections);
  const homeSectionsLoading = useSelector(selectHomeSectionsIsLoading);

  const user = useReduxSelector(str => str.user);

  useEffect(() => {
    dispatchStore({type: GET_HOME_SECTIONS_REQUEST});
  }, [dispatchStore]);
  const {
    addresses,
    selectedAddressId,
    onSelectedAddressChange,
    addressModalVisible,
    setAddressModalVisible,
    onAddNewAddressPress,
  } = useHeaderUserAddresses(true);

  const {checkPermission} = useLocation();

  useEffect(() => {
    if (!user.isGuest) {
      checkPermission();
    }
  }, [user.isGuest]);

  return (
    <View style={[styles.container]}>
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
        contentContainerStyle={{
          flexGrow: homeSectionsLoading || !homeSections?.length ? 1 : 0,
        }}
        style={styles.mainContainer}>
        {homeSectionsLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size={'small'} color={colors.darkGreen} />
          </View>
        ) : homeSections?.length ? (
          homeSections.map((section: any, index: number) => {
            return (
              <>
                {section?.type === 'store-carousel' &&
                section.stores?.length ? (
                  <View key={index} style={styles.storeTitleContainer}>
                    <CustomText
                      text={section?.title}
                      variant="h4"
                      textColor={colors.darkGreen}
                      style={styles.storeTitle}
                      numberOfLines={1}
                    />
                    <TouchableOpacity style={styles.moreButton}>
                      <CustomText
                        text={'See All'}
                        variant="title"
                        textColor={colors.primaryGreen}
                        style={styles.storeTitleMoreButton}
                        numberOfLines={1}
                      />
                      <RightArrowSVG
                        width={widthPercentageScale(4.6)}
                        height={widthPercentageScale(4.6)}
                      />
                    </TouchableOpacity>
                  </View>
                ) : null}

                <FlatList
                  data={section.items || section.stores}
                  horizontal
                  keyExtractor={(_, i) => i.toString()}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item}) => {
                    return (
                      <>
                        {section?.style === 'badge' ? (
                          <ChipCard item={item} />
                        ) : section?.style === 'icon' ? (
                          <CategoryCard item={item} />
                        ) : (
                          <StoreCard item={item} />
                        )}
                      </>
                    );
                  }}
                />
              </>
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
