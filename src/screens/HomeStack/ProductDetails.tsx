import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {CustomHeader} from 'src/components/shared/CustomHeader';
import {colors} from 'src/theme/colors';
import {useNavigation} from '@react-navigation/native';
import {AuthStackNavigation} from 'src/routes/AuthStack';
import {CustomText} from 'src/components/shared/CustomText';
import Burger from '../../../assets/images/details/burger.png';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import Octicons from 'react-native-vector-icons/Octicons';
import {CustomModal} from 'src/components/shared/CustomModal';
import {CustomButton} from 'src/components/shared/CustomButton';
import CustomCount from 'src/components/shared/CustomCount/CustomCount';
import Carousel, {Pagination} from 'react-native-snap-carousel';

const burger = [
  {name: 'Add Beef Patty', cal: 217, price: 99.99, id: 1},
  {name: 'Add Beef Patty', cal: 218, price: 99.99, id: 2},
  {name: 'Add Beef Patty', cal: 219, price: 99.99, id: 3},
  {name: 'Add Beef Patty', cal: 220, price: 99.99, id: 4},
];

const sauces = [
  {name: 'Added Sauce Example', cal: 217, price: 99.99, id: 1},
  {name: 'Add Beef Patty', cal: 218, price: 99.99, id: 2},
  {name: 'Add Beef Patty', cal: 219, price: 99.99, id: 3},
  {name: 'Some Sauce Title', cal: 220, price: 99.99, id: 4},
];

const ProductDetails = () => {
  const navigation = useNavigation<AuthStackNavigation>();
  const [visible, setVisible] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const openModal = () => {
    setVisible(true);
  };

  const _renderItem = ({item, index}: {item: any; index: number}) => {
    return (
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={Burger} />
        <Pagination
          dotsLength={burger.length}
          activeDotIndex={activeIndex}
          containerStyle={styles.paginationContainer}
          dotStyle={styles.dot}
          inactiveDotStyle={styles.inactiveDot}
          inactiveDotOpacity={0.4}
          inactiveDotScale={0.6}
        />
      </View>
    );
  };

  return (
    <>
      <CustomHeader
        title="Product info"
        titleColor={colors.white}
        containerBackgroundColor={colors.primaryGreen}
        startButtonIconType="back"
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Carousel
            data={burger}
            renderItem={_renderItem}
            sliderWidth={scale(322)}
            itemWidth={scale(322)}
            onSnapToItem={(index: number) => setActiveIndex(index)}
          />
          <CustomText
            style={styles.productName}
            text="Spicy Mega Burger"
            variant="h3"
            textColor={colors.darkGreen}
          />
          <CustomText
            text="₦99.99"
            variant="label"
            textColor={colors.primaryGreen}
          />
          <CustomText
            style={styles.description}
            text="Volutpat nulla tincidunt sit at non. Proin volutpat amet enim a nulla sed felis."
            variant="label"
            textColor={colors.dark}
          />
        </View>
        <View style={styles.infoContainer}>
          <CustomText text="Info" variant="h4" textColor={colors.darkGreen} />
          <CustomText
            text="12 Servings"
            variant="label"
            textColor={colors.dark}
          />
          <CustomText
            text="If you have any questions about allergens or anything"
            text2="please contact the vendor"
            variant="label"
            textColor={colors.dark}
          />
        </View>
        <View style={styles.additionsContainer}>
          <CustomText
            text="Add to your burger"
            variant="h4"
            textColor={colors.darkGreen}
            style={styles.additionsTitle}
          />
          <CustomText
            text="Lorem ipsum dolor sit amet consectetur."
            variant="label"
            textColor={colors.dark}
          />
          <CustomText
            text="Extra toppings"
            variant="h5"
            textColor={colors.darkGreen}
            style={styles.Title}
          />
          {burger.map(item => (
            <View style={styles.itemContainer} key={item.id}>
              <View style={styles.itemDetails}>
                <CustomText
                  text={item.name}
                  variant="label"
                  textColor={colors.darkGreen}
                />
                <CustomText
                  text={`${item.cal.toString()} kcal`}
                  variant="small"
                  textColor={colors.dark}
                />
              </View>
              <View style={styles.itemAction}>
                <View style={styles.itemPrice}>
                  <CustomText
                    text={`₦${item.price.toString()}`}
                    variant="label"
                    textColor={colors.primaryGreen}
                  />
                </View>
                <TouchableOpacity style={styles.addButton} onPress={openModal}>
                  <Octicons name="plus" size={18} color={colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <CustomText
            style={styles.Title}
            text="Sauces"
            variant="h5"
            textColor={colors.darkGreen}
          />
          {sauces.map(item => (
            <View style={styles.itemContainer} key={item.id}>
              <View style={styles.itemDetails}>
                <CustomText
                  text={item.name}
                  variant="label"
                  textColor={colors.darkGreen}
                />
                <CustomText
                  text={`${item.cal.toString()} kcal`}
                  variant="small"
                  textColor={colors.dark}
                />
              </View>
              <View style={styles.itemAction}>
                <View style={styles.itemPrice}>
                  <CustomText
                    text={`₦${item.price.toString()}`}
                    variant="label"
                    textColor={colors.primaryGreen}
                  />
                </View>
                <TouchableOpacity style={styles.addButton} onPress={openModal}>
                  <Octicons name="plus" size={18} color={colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
        <CustomModal
          hideYesNoButton={true}
          isVisible={visible}
          onBackdropPress={() => setVisible(false)}>
          <View style={styles.modalContent}>
            <CustomCount containerStyle={styles.count} />
            <CustomButton
              text="Add to Basket"
              IconComponent={
                <Octicons name="plus" size={20} color={colors.white} />
              }
              btnContainerStyle={styles.addButtonModal}
              onPress={() => setVisible(false)}
            />
          </View>
        </CustomModal>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageContainer: {
    paddingTop: vs(8),
    padding: scale(14),
    alignItems: 'center',
  },
  image: {
    borderRadius: moderateScale(20),
    alignSelf: 'center',
    width: scale(322),
    height: vs(238),
  },
  productName: {
    marginBottom: vs(4),
  },
  description: {
    paddingVertical: vs(18),
    borderBottomWidth: 1,
    borderBottomColor: colors.grey,
  },
  infoContainer: {
    gap: vs(8),
    padding: scale(14),
  },
  additionsContainer: {
    padding: scale(14),
    backgroundColor: colors.disabledFillColorLight,
    flex: 1,
  },
  additionsTitle: {
    marginBottom: vs(4),
  },

  Title: {
    width: scale(320),
    borderBottomWidth: 1,
    borderBottomColor: colors.grey,
    paddingBottom: vs(12),
    paddingTop: vs(18),
  },
  itemPrice: {
    marginRight: 10,
  },
  itemContainer: {
    paddingVertical: vs(14),
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.grey,
  },
  itemDetails: {
    flex: 1,
  },
  itemAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: scale(100),
    flexDirection: 'row',
  },
  addButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: scale(40),
    height: vs(45),
    backgroundColor: colors.primaryGreen,
    borderRadius: moderateScale(200),
  },

  modalContent: {
    top: -40,
    height: vs(80),
    alignItems: 'center',
    gap: 20,
  },
  addButtonModal: {
    borderRadius: 15,
    backgroundColor: colors.primaryGreen,
    width: scale(300),
  },
  paginationContainer: {
    paddingTop: vs(10),
    position: 'absolute',
    bottom: vs(14),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  dot: {
    width: 15,
    height: 15,
    borderRadius: 15,
    backgroundColor: colors.primaryGreen,
    marginHorizontal: 8,
  },
  inactiveDot: {
    backgroundColor: colors.grey,
  },
  count: {width: scale(130), height: vs(45), padding: scale(10)},
});

export default ProductDetails;
