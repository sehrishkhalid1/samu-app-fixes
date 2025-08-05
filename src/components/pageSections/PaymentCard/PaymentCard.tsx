import React from 'react';
import {View, Image, StyleSheet, ImageSourcePropType} from 'react-native';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {CustomText} from 'src/components/shared/CustomText';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';
import {colors} from 'src/theme/colors';
interface PaymentCardProps {
  item: {
    image: ImageSourcePropType;
    title: string;
    desc: string;
    radioBtn: number;
    id: number;
  };
  selectedOption: number | null;
  handleOptionSelect: (item: any) => void;
}

const PaymentCard: React.FC<PaymentCardProps> = ({
  item,
  selectedOption,
  handleOptionSelect,
}) => {
  return (
    <CustomTouchableSVG
      containerStyle={[
        styles.sectionContainer,
        {
          backgroundColor:
            selectedOption === item.id ? colors.green50 : colors.white,
          paddingLeft: 0,
          borderWidth: 1,
          borderColor:
            selectedOption === item.id ? colors.primaryGreen : colors.grey,
        },
      ]}
      onPress={() => {
        handleOptionSelect(item);
      }}>
      <View style={styles.textContainer}>
        <Image source={item.image} style={styles.paymentImage} />
        <View style={styles.flex}>
          <CustomText
            text={item.title}
            variant="h5"
            textColor={colors.darkGreen}
          />
          <CustomText
            text={item.desc}
            variant="small"
            textColor={colors.dark}
          />
        </View>

        <CustomTouchableSVG
          onPress={() => {}}
          containerStyle={styles.radioBtnContainer}>
          <View
            style={[
              styles.radioBtn,
              {
                backgroundColor:
                  selectedOption === item.id
                    ? colors.primaryGreen
                    : 'transparent',
              },
            ]}
          />
        </CustomTouchableSVG>
      </View>
    </CustomTouchableSVG>
  );
};

export default PaymentCard;

const styles = StyleSheet.create({
  flex: {flex: 1},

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

  paymentImage: {
    marginHorizontal: scale(10),
    width: scale(30),
    height: vs(30),
    objectFit: 'contain',
  },
  radioBtnContainer: {
    borderColor: colors.primaryGreen,
    borderWidth: 1,
    padding: scale(3),
    borderRadius: moderateScale(20),
  },
  radioBtn: {
    padding: scale(4),
    borderRadius: moderateScale(20),
  },
});
