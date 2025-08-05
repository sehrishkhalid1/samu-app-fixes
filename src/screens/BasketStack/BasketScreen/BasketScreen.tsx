import {useNavigation} from '@react-navigation/native';
import Cocacola from 'assets/images/Cocacola.png';
import Lays from 'assets/images/Lays.png';
import IceCream from 'assets/images/categories/product_ice_cream.png';
import Knife from 'assets/images/icons/fork-knife.png';
import React, {useCallback, useState} from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import BasketCard from 'src/components/pageSections/BasketCard';
import PriceCard from 'src/components/pageSections/PriceCard';
import TextContentCard from 'src/components/pageSections/TextContentCard';
import {CustomTextInput} from 'src/components/shared/CustomInputText';
import {CustomText} from 'src/components/shared/CustomText';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import CreditIcon from '../../../../assets/images/credit-icon.png';
import DeliveryIcon from '../../../../assets/images/delivery-icon.png';
import Location from '../../../../assets/images/location.png';
import PaymentIcon from '../../../../assets/images/payment-icon.png';
import VisaIcon from '../../../../assets/images/visa-icon.png';
import {CustomButton} from '../../../components/shared/CustomButton';
import {CustomHeader} from '../../../components/shared/CustomHeader';
import {CustomStatusBar} from '../../../components/shared/CustomStatusBar';
import {RootStackNavigation} from '../../../routes/RootStack';
import {Route} from '../../../routes/Route';
import {colors} from '../../../theme/colors';
import {CustomModal} from 'src/components/shared/CustomModal';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Success from '../../../../assets/images/Success.png';
import Text from '../../../../assets/images/Text.png';
import PaymentCard from 'src/components/pageSections/PaymentCard/PaymentCard';
import AntDesign from 'react-native-vector-icons/AntDesign';

const Options = [
  {
    image: VisaIcon,
    title: 'Visa',
    desc: 'Card ending with ***1',
    radioBtn: 0,
    id: 1,
  },
  {
    image: CreditIcon,
    title: 'Pay with Credits',
    desc: 'Credit balance: ₦250.00',
    radioBtn: 1,
    id: 2,
  },
  {
    image: DeliveryIcon,
    title: 'Pay at Delivery ',
    desc: 'Card/Transfers Only',
    radioBtn: 2,
    id: 3,
  },
];

const Summary = [
  {
    title: 'Subtotal',
    price: '₦219.89',
    id: 1,
  },
  {
    title: 'Tip',
    price: '0.00',
    id: 2,
  },
  {
    title: 'Shipping',
    price: 'FREE',
    id: 3,
  },
  {
    title: 'Total',
    price: '₦219,89',
    id: 3,
  },
];

const Tip = [
  {
    price: '₦5.00',
    id: 1,
  },
  {
    price: '₦10.00',
    id: 2,
  },
  {
    price: '₦20.00',
    id: 3,
  },
  {
    price: 'Other',
    id: 4,
  },
];

const item = [
  {
    image: Cocacola,
    title: 'Coca Cola Zero Sugar 1.5L',
    price: '₦99.99',
    id: 1,
  },
  {
    image: Lays,
    title: "Lay's Classic Potato Chips",
    price: '₦99.99',
    id: 2,
  },
  {
    image: IceCream,
    title: 'Ben&Jerry’s Ice Cream 500g',
    price: '₦99.99',
    id: 3,
  },
];

export default function BasketScreen() {
  const navigation = useNavigation<RootStackNavigation>();

  // const onNavigateToSignUpScreen = useCallback(() => {
  //   navigation.navigate(Route.AuthStack, {screen: Route.SignUpScreen});
  // }, [navigation]);

  // const onSubmit = () => {
  //   onNavigateToSignUpScreen();
  // };

  const [visible, setVisible] = useState<boolean>(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [noteModalVisible, setNoteModalVisible] = useState(false);
  const [tipModalVisible, setTipModalVisible] = useState(false);

  const openNoteModal = () => {
    setNoteModalVisible(true);
  };

  const openTipModal = () => {
    setTipModalVisible(true);
  };

  const toggleSwitch = () => {
    setIsEnabled(previousState => !previousState);

    alert(`Switch is ${!isEnabled ? 'on' : 'off'}`);
  };

  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionSelect = useCallback(Options => {
    setSelectedOption(Options.id);
  }, []);

  return (
    <View style={styles.container}>
      <CustomStatusBar backgroundColor={colors.darkGreen} />
      <CustomHeader
        title="YOUR BASKET"
        titleColor={colors.white}
        containerBackgroundColor={colors.darkGreen}
        startButtonIconType="close"
      />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.select<
          'height' | 'position' | 'padding' | undefined
        >({
          ios: 'padding',
          android: undefined,
        })}
        keyboardVerticalOffset={0}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewContentContainer}>
          <TextContentCard
            title="Delivery time"
            position="flex-end"
            icon={
              <MaterialCommunityIcons
                color={colors.darkGreen}
                size={20}
                name="clock-time-eight"
              />
            }
            description="Delivery in around 30min"
            buttonLabel="Change"
            buttonOnPress={() => {}}
            sectionContainer={styles.sectionContainer}
          />

          <TextContentCard
            title="Cutlery"
            icon={<Image source={Knife} style={styles.icon} />}
            description="Help us reduce plastic waste - only request cultery when you need it"
            position="flex-start"
            buttonLabel={
              <Switch
                trackColor={{
                  false: colors.grey,
                  true: colors.primaryGreen,
                }}
                thumbColor={isEnabled ? colors.white : colors.white}
                ios_backgroundColor={colors.grey}
                onValueChange={toggleSwitch}
                value={isEnabled}
              />
            }
            iconContainerStyle={{marginRight: 5}}
            buttonOnPress={() => {}}
          />

          <View style={[styles.sectionContainer, {padding: 0}]}>
            {item.map(item => (
              <BasketCard key={item.id} item={item} />
            ))}
          </View>
          <CustomTouchableSVG onPress={openNoteModal}>
            <TextContentCard
              title="Note for Restaurant"
              description="Let us know if you have any allergies we should be aware of"
              buttonLabel={
                <MaterialIcons
                  name="keyboard-arrow-right"
                  size={30}
                  color={colors.primaryGreen}
                />
              }
              position="flex-end"
            />
          </CustomTouchableSVG>

          <CustomModal
            containerStyle={styles.noteModal}
            isVisible={noteModalVisible}
            hideYesNoButton={true}
            onBackdropPress={() => setNoteModalVisible(false)}>
            <CustomTouchableSVG
              containerStyle={styles.handle}
              onPress={() => setNoteModalVisible(false)}
            />
            <CustomText
              style={styles.noteTitle}
              text="Note for Restaurant"
              variant="h3"
              textColor={colors.black}
            />
            <CustomText
              style={{textAlign: 'center'}}
              text="Please lets us know about any allergies you might have, so we can take that into consideration when preparing food for you."
              variant="text"
              textColor={colors.dark}
            />
            <CustomTextInput
              style={{textAlignVertical: 'top', padding: scale(10)}}
              multiline={true}
              placeholderTextColor={colors.dark}
              placeholder="Enter details about your allergies"
              containerStyle={styles.noteInput}
            />
            <View
              style={[
                styles.row,
                {justifyContent: 'space-evenly', marginHorizontal: scale(10)},
              ]}>
              <CustomButton
                textColor={colors.darkGreen}
                onPress={() => setNoteModalVisible(false)}
                text="Cancle"
                btnContainerStyle={styles.cancleBtn}
              />
              <CustomButton
                textColor={colors.white}
                onPress={() => setNoteModalVisible(false)}
                text="Submit"
                btnContainerStyle={styles.submitBtn}
              />
            </View>
          </CustomModal>

          <View style={styles.sectionContainer}>
            <CustomText
              text="Delivery Address"
              variant="h4"
              textColor={colors.darkGreen}
            />
            <View style={[styles.textContainer, {marginVertical: vs(10)}]}>
              <Image source={Location} style={styles.locationIcon} />
              <View style={styles.flex}>
                <CustomText
                  text="14 Mombolo close, Abuja"
                  variant="label"
                  textColor={colors.dark}
                />
              </View>
              <CustomTouchableSVG onPress={() => {}}>
                <MaterialIcons
                  name="keyboard-arrow-right"
                  size={30}
                  color={colors.primaryGreen}
                />
              </CustomTouchableSVG>
            </View>

            <CustomText
              text="Leave a note for courier"
              variant="h5"
              textColor={colors.darkGreen}
            />
            <CustomTextInput
              value=""
              onChange={() => {}}
              multiline={true}
              containerStyle={[
                styles.inputContainer,
                {marginTop: vs(10), height: vs(70)},
              ]}
              placeholder="Enter your message"
            />
          </View>

          <View style={styles.sectionContainer}>
            <CustomText
              text="Payment Options"
              variant="h4"
              textColor={colors.darkGreen}
            />
            {Options.map(item => (
              <PaymentCard
                key={item.id}
                item={item}
                selectedOption={selectedOption}
                handleOptionSelect={handleOptionSelect}
              />
            ))}

            <CustomTouchableSVG
              onPress={() => {}}
              containerStyle={[
                styles.sectionContainer,
                {paddingLeft: 0, paddingRight: scale(6)},
              ]}>
              <View style={styles.textContainer}>
                <Image source={PaymentIcon} style={styles.paymentImage} />
                <CustomText
                  style={styles.flex}
                  text="Change Payment method"
                  variant="h5"
                  textColor={colors.darkGreen}
                />

                <MaterialIcons
                  name="keyboard-arrow-right"
                  size={30}
                  color={colors.primaryGreen}
                />
              </View>
            </CustomTouchableSVG>
          </View>

          <View style={[styles.sectionContainer, {gap: 8}]}>
            <CustomText
              text="Coupon Code"
              variant="h4"
              textColor={colors.darkGreen}
            />
            <View style={[styles.row, {gap: 8}]}>
              <View style={styles.flex}>
                <CustomTextInput
                  value=""
                  onChange={() => {}}
                  containerStyle={styles.inputContainer}
                  placeholder="Enter code here"
                />
              </View>
              <CustomButton
                onPress={() => {}}
                btnContainerStyle={[styles.applyButton, {alignSelf: 'center'}]}
                touchableBackgroundColor={colors.darkGreen}
                containerStyle={styles.applyButton}
                text={'Apply'}
              />
            </View>
          </View>

          <View style={[styles.sectionContainer]}>
            <CustomText
              text="Leave a tip for Rider"
              variant="h5"
              textColor={colors.darkGreen}
            />
            <View style={[styles.row, {gap: 3}]}>
              {Tip.map(item => (
                <CustomTouchableSVG
                  key={item.id}
                  disabled={item.price !== 'Other'}
                  onPress={(item.price === 'Other' ? openTipModal : null)}
                  containerStyle={[
                    styles.sectionContainer,
                    styles.tipContainer,
                  ]}>
                  <CustomText
                    text={item.price}
                    variant="title"
                    textColor={colors.darkGreen}
                  />
                </CustomTouchableSVG>
              ))}
            </View>
          </View>

          <CustomModal
            containerStyle={styles.tipModal}
            isVisible={tipModalVisible}
            onBackdropPress={() => setTipModalVisible(false)}
            hideYesNoButton={true}>
            <CustomTouchableSVG
              onPress={() => setTipModalVisible(false)}
              containerStyle={styles.crossIcon}>
              <AntDesign color={colors.primary800} name="close" size={35} />
            </CustomTouchableSVG>
            <CustomText
              style={styles.tipText}
              text="Enter your tip"
              variant="h3"
              textColor={colors.black}
            />
            <CustomText
              style={{textAlign: 'center'}}
              text="Enter a custom amount for the tip you want to leave for this Rider."
              variant="text"
              textColor={colors.dark}
            />
            <View style={styles.inputView}>
              <Image style={styles.textIcon} source={Text} />
              <View style={styles.inputLine} />
              <CustomTextInput
                multiline={true}
                inputContainerStyle={styles.tipInput}
                containerStyle={styles.tipInputContainer}
                placeholder="Enter Amount"
              />
            </View>
          </CustomModal>

          <View style={styles.sectionContainer}>
            <CustomText
              text="Summary"
              variant="h4"
              textColor={colors.darkGreen}
            />
            {Summary.map(item => (
              <PriceCard
                key={item.id}
                title={item.title}
                price={item.price}
                containerStyle={styles.row}
              />
            ))}
          </View>

          <CustomButton
            // onPress={onSubmit}
            onPress={() => {
              setVisible(true);
            }}
            text="Checkout ₦219,89"
            containerStyle={styles.checkout}
            hasBackView
          />
          <CustomModal
            containerStyle={styles.modal}
            hideYesNoButton={true}
            isVisible={visible}
            onBackdropPress={() => setVisible(false)}
            onCancel={() => setVisible(false)}>
            <CustomTouchableSVG
              onPress={() => setVisible(false)}
              containerStyle={styles.closeBtn}>
              <Ionicons name="close" size={30} color={colors.white} />
            </CustomTouchableSVG>
            <View style={styles.modalContainer}>
              <Image
                resizeMode="contain"
                style={styles.successIcon}
                source={Success}
              />
              <CustomText
                style={{alignSelf: 'center'}}
                textColor={colors.white}
                variant="h1"
                text="Success!"
              />
              <CustomText
                style={{textAlign: 'center'}}
                textColor={colors.white}
                variant="text"
                text="Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante"
              />

              <CustomButton
                touchableBackgroundColor={colors.darkGreen}
                onPress={() => {}}
                text="View Order Status"
                containerStyle={styles.modalBtn}
              />
            </View>
          </CustomModal>
        </ScrollView>
        {/* <View style={styles.emptyContainer}>
          <Image
            resizeMode="contain"
            style={styles.emptyImage}
            source={Empty}
          />
          <CustomText
            style={[styles.emptyText, {marginVertical: vs(10)}]}
            text="Your Basket is Empty"
            variant="h1"
            textColor={colors.darkGreen}
          />
          <CustomText
            style={styles.emptyText}
            text="Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posuere erat a ante"
            variant="text"
            textColor={colors.darkGreen}
          />
          <CustomButton
            onPress={() => {}}
            text="Shop Now"
            containerStyle={styles.checkout}
            hasBackView
            active
          />
        </View> */}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  flex: {flex: 1},
  header: {},
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollViewContentContainer: {
    paddingHorizontal: scale(20),
    paddingBottom: vs(100),
    flexGrow: 1,
  },
  sectionContainer: {
    marginTop: vs(14),
    padding: scale(10),
    borderColor: colors.grey,
    borderWidth: 1,
    borderRadius: moderateScale(12),
  },
  listItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: vs(14),
    borderColor: colors.grey,
    borderBottomWidth: 1,
  },
  tipContainer: {
    width: scale(70),
    borderRadius: moderateScale(30),
  },
  checkout: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  customButtonText: {
    paddingVertical: scale(0),
    paddingHorizontal: scale(0),
    width: scale(54),
  },
  customButtonContainer: {
    backgroundColor: 'transparent',
    height: vs(26),
  },

  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    width: scale(14),
    height: vs(18),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: vs(5),
  },
  text: {
    marginTop: vs(10),
    width: scale(230),
  },
  msgIcon: {
    width: scale(15),
    height: vs(20),
    objectFit: 'contain',
  },
  locationIcon: {
    width: scale(15),
    height: vs(20),
    objectFit: 'contain',
  },
  inputContainer: {
    marginHorizontal: scale(0),
    marginVertical: vs(0),
  },
  paymentImage: {
    marginHorizontal: scale(10),
    width: scale(30),
    height: vs(30),
    objectFit: 'contain',
  },
  applyButton: {
    backgroundColor: colors.darkGreen,
    borderRadius: moderateScale(10),
    width: scale(80),
    alignSelf: 'center',
  },
  emptyContainer: {
    paddingBottom: vs(100),
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(50),
  },
  emptyImage: {
    width: scale(270),
    height: vs(180),
  },
  emptyText: {
    textAlign: 'center',
    alignSelf: 'center',
  },
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    rowGap: vs(14),
    padding: scale(22),
  },
  modal: {
    position: 'relative',
    paddingVertical: 0,
    backgroundColor: colors.primaryGreen,
    flex: 1,
    borderTopRightRadius: 0,
    borderTopLeftRadius: 0,
  },
  closeBtn: {position: 'absolute', left: 20, top: 20},
  successIcon: {width: scale(200), height: vs(200)},
  modalBtn: {
    width: scale(350),
    position: 'absolute',
    bottom: 0,
  },
  noteModal: {
    height: vs(394),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cancleBtn: {
    backgroundColor: colors.white,
    width: scale(140),
    borderWidth: 1,
    borderRadius: moderateScale(10),
    borderColor: colors.grey,
  },
  submitBtn: {
    backgroundColor: colors.darkGreen,
    width: scale(140),
    borderRadius: moderateScale(10),
  },
  handle: {
    position: 'absolute',
    top: vs(15),
    backgroundColor: colors.grey,
    width: scale(30),
    height: vs(5),
    borderRadius: moderateScale(10),
  },
  noteInput: {
    height: vs(120),
    marginHorizontal: scale(0),
  },
  noteTitle: {
    alignSelf: 'center',
    marginBottom: vs(20),
  },
  tipModal: {
    borderTopLeftRadius: moderateScale(15),
    borderTopRightRadius: moderateScale(15),
    alignItems: 'center',
    height: vs(212),
    position: 'relative',
    padding: 0,
    paddingHorizontal: scale(40),
  },
  crossIcon: {position: 'absolute', right: 15, top: 15},
  inputView: {
    width: scale(300),
    marginVertical: vs(20),
    alignItems: 'center',
    backgroundColor: colors.inputBackgroundColor,
    borderWidth: 1,
    borderColor: colors.gray73,
    borderRadius: scale(7.5),
    flexDirection: 'row',
  },
  textIcon: {
    width: scale(12),
    height: vs(18),
    marginHorizontal: scale(15),
  },
  inputLine: {
    borderLeftWidth: 1,
    borderColor: colors.gray73,
    height: vs(25),
  },
  tipInput: {
    borderRadius: scale(0),
    borderWidth: 0,
  },
  tipInputContainer: {
    width: scale(250),
    marginHorizontal: scale(0),
    marginVertical: vs(0),
  },
  tipText: {alignSelf: 'center', marginBottom: vs(15)},
});
