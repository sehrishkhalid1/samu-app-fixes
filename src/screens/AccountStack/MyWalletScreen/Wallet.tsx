import {
  ButtonProps,
  Image,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {CustomStatusBar} from 'src/components/shared/CustomStatusBar';
import {colors} from 'src/theme/colors';
import {CustomHeader} from 'src/components/shared/CustomHeader';
import PaymentCard from 'src/components/pageSections/PaymentCard/PaymentCard';
import VisaIcon from '../../../../assets/images/visa-icon.png';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import {CustomText} from 'src/components/shared/CustomText';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import PaymentIcon from '../../../../assets/images/payment-icon.png';
import CoinIcon from '../../../../assets/images/coin-icon.png';
import {CustomButton} from 'src/components/shared/CustomButton';
import {CustomModal} from 'src/components/shared/CustomModal';

interface Options {
  image: ImageSourcePropType;
  title: string;
  desc: string;
  radioBtn: ButtonProps;
  id: number;
}

const Options = [
  {
    image: VisaIcon,
    title: 'Visa',
    desc: 'Card ending with ***1',
    radioBtn: 0,
    id: 1,
  },
  {
    image: VisaIcon,
    title: 'Visa',
    desc: 'Card ending with ***1',
    radioBtn: 0,
    id: 2,
  },
];

const Wallet = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleOptionSelect = useCallback((Options: Options) => {
    setSelectedOption(Options.id);
    setVisible(true);
  }, []);

  return (
    <View style={styles.flex}>
      <CustomStatusBar backgroundColor={colors.primaryGreen} />
      <CustomHeader
        title="Wallet"
        titleColor={colors.white}
        containerBackgroundColor={colors.primaryGreen}
        startButtonIconType="back"
      />
      <View style={styles.container}>
        <View style={styles.card}>
          <Image style={styles.coinIcon} source={CoinIcon} />
          <CustomText
            style={styles.center}
            text="₦250.00"
            variant="h2"
            textColor={colors.darkGreen}
          />
          <CustomText
            style={styles.center}
            text="Current Credits"
            variant="Figtree"
            textColor={colors.darkGreen}
          />
        </View>
        <CustomText
          style={[styles.center, {marginTop: vs(20)}]}
          text="Your Payment Methods:"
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
            {
              paddingLeft: 0,
              paddingRight: scale(6),
              backgroundColor: colors.white,
            },
          ]}>
          <View style={styles.textContainer}>
            <Image source={PaymentIcon} style={styles.paymentImage} />
            <CustomText
              style={styles.flex}
              text="Add New Payment Method"
              variant="h5"
              textColor={colors.darkGreen}
            />
            <MaterialIcons
              name="keyboard-arrow-right"
              size={30}
              color={colors.primaryGreen}
            />
          </View>
          <CustomModal
            onBackdropPress={() => setVisible(false)}
            hideYesNoButton={true}
            isVisible={visible}>
            <CustomButton
              onPress={() => {
                setVisible(false);
              }}
              text="Save Changes"
              containerStyle={styles.saveBtn}
              hasBackView
            />
          </CustomModal>
        </CustomTouchableSVG>
      </View>
    </View>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  flex: {flex: 1},
  center: {alignSelf: 'center'},
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: colors.white,
    position: 'relative',
  },
  sectionContainer: {
    marginTop: vs(14),
    padding: scale(10),
    borderColor: colors.grey,
    borderWidth: 1,
    borderRadius: moderateScale(12),
  },

  textContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  card: {
    backgroundColor: colors.green50,
    borderRadius: moderateScale(15),
    alignItems: 'center',
    padding: vs(22),
  },
  paymentImage: {
    marginHorizontal: scale(10),
    width: scale(30),
    height: vs(30),
    objectFit: 'contain',
  },
  coinIcon: {
    width: scale(40),
    height: vs(40),
    objectFit: 'contain',
  },
  saveBtn: {
    borderWidth: 0,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 20,
  },
});
