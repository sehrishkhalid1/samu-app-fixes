import React, {ReactNode} from 'react';
import {View, StyleSheet} from 'react-native';
import {CustomText} from 'src/components/shared/CustomText';
import {moderateScale, scale, vs} from 'react-native-size-matters';
import {colors} from 'src/theme/colors';
import {CustomTouchableSVG} from 'src/components/shared/CustomTouchableSVG';

interface TextContentCardProps {
  title?: string;
  icon?: ReactNode;
  description?: string;
  buttonLabel?: string | Element;
  buttonOnPress?: () => void;
  sectionContainer?: object;
  descriptionStyle?: object;
  position: 'flex-start' | 'center' | 'flex-end';
}

const TextContentCard: React.FC<TextContentCardProps> = ({
  title = '',
  icon,
  description = '',
  buttonLabel = '',
  sectionContainer,
  buttonOnPress,
  descriptionStyle,
  position,
}) => (
  <View style={[styles.sectionContainer, sectionContainer]}>
    <View style={styles.flex}>
      <View style={styles.textContainer}>
        {icon}
        <CustomText text={title} variant="h4" textColor={colors.darkGreen} />
      </View>
      <View style={styles.flex}>
        <CustomText
          text={description}
          variant="label"
          textColor={colors.dark}
          style={descriptionStyle}
        />
      </View>
    </View>
    <View
      style={{
        width: scale(50),
        justifyContent: 'flex-end',
        flexDirection: position === 'flex-start' ? 'row' : 'column',
        alignItems: position,
      }}>
      <CustomTouchableSVG onPress={buttonOnPress}>
        {buttonLabel && (
          <CustomText
            textColor={colors.primaryGreen}
            variant="text"
            text={buttonLabel}
          />
        )}
      </CustomTouchableSVG>
    </View>
  </View>
);

export default TextContentCard;

const styles = StyleSheet.create({
  sectionContainer: {
    flexDirection: 'row',
    marginTop: vs(14),
    padding: scale(10),
    borderColor: colors.grey,
    borderWidth: 1,
    borderRadius: moderateScale(12),
  },
  textContainer: {
    gap: scale(5),
    marginBottom: vs(5),
    flexDirection: 'row',
    alignItems: 'center',
  },
  flex: {
    flex: 1,
  },
});
