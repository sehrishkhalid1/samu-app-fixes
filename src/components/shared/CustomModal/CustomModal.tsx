import React, {ReactNode} from 'react';
import {View, StyleSheet, TextStyle, ViewStyle} from 'react-native';
import Modal from 'react-native-modal';
import {CustomText} from '../CustomText';
import {CustomButton} from '../CustomButton';
import {colors} from '../../../theme/colors';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {scale} from 'react-native-size-matters';

interface Styles {
  modalContainer: ViewStyle;
  modalBody: ViewStyle;
  modalTitle: TextStyle;
  modalText: TextStyle;
  modalButton: ViewStyle;
}

const theme = createCustomTheme();

const styles = StyleSheet.create<Styles>({
  modalContainer: {
    width: '100%',
    margin: 0,
    justifyContent: 'flex-end',
  },
  modalBody: {
    backgroundColor: colors.white,
    borderTopLeftRadius: theme.spacing.l,
    borderTopRightRadius: theme.spacing.l,
    padding: theme.spacing.l,
    paddingBottom: scale(42.8),
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    alignSelf: 'center',
  },
  modalText: {
    textAlign: 'center',
    marginTop: scale(15),
  },
  modalButton: {
    lineHeight: 0,
    flex: 1,
  },
});

interface Props {
  isVisible?: boolean;
  containerStyle?: ViewStyle;
  hideYesNoButton?: Boolean;
  cancelButtonStyle?: ViewStyle;
  okButtonStyle?: ViewStyle;
  title?: string;
  titleStyle?: TextStyle;
  children?: ReactNode;
  okText?: string;
  cancelText?: string;
  onOk?: () => void;
  onCancel?: () => void;
  onModalHide?: () => void;
  onBackdropPress?: () => void;
}

export default function CustomModal({
  isVisible = false,
  containerStyle = {},
  hideYesNoButton = false,
  cancelButtonStyle = {},
  okButtonStyle = {},
  titleStyle = {},
  title,
  okText = 'Yes',
  cancelText = 'No',
  children,
  onOk = () => {},
  onCancel = () => {},
  onModalHide = () => {},
  onBackdropPress = () => {},
  ...rest
}: Props) {
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalContainer}
      onModalHide={onModalHide}
      onBackdropPress={onBackdropPress}
      {...rest}>
      <View style={[styles.modalBody, containerStyle]}>
        <CustomText
          variant="h1"
          text={title}
          style={[styles.modalTitle, titleStyle]}
        />
        {children}
        {!hideYesNoButton ? (
          <View style={{flexDirection: 'row', marginTop: 10}}>
            {cancelText != '' && (
              <CustomButton
                text={cancelText}
                touchableBackgroundColor={colors.white}
                textColor={colors.dark}
                onPress={() => onCancel()}
                containerStyle={[styles.modalButton, cancelButtonStyle]}
              />
            )}
            {okText != '' && (
              <CustomButton
                text={okText}
                touchableBackgroundColor={colors.warning}
                containerStyle={[styles.modalButton, okButtonStyle]}
                onPress={() => onOk()}
              />
            )}
          </View>
        ) : null}
      </View>
    </Modal>
  );
}
