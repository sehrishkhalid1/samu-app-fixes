import React, {
  ReactElement,
  useEffect,
  useCallback,
  useState,
  useRef,
} from 'react';
import {
  Platform,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {CustomText} from '../CustomText';
import {createCustomTheme} from '../../../theme/createCustomTheme';
import {colors} from '../../../theme/colors';
import {CustomTouchableSVG} from '../CustomTouchableSVG';
import CircularBackSVG from 'assets/svg/CircularBackSVG';
import BackSVG from 'assets/svg/BackSVG';
import CloseSVG from 'assets/svg/CloseSVG';
import LogoSVG from 'assets/svg/LogoSVG';
import {CustomTextInput} from '../CustomInputText';
import SearchSVG from 'assets/svg/SearchSVG';
import CrossSVG from 'assets/svg/CrossSVG';
import {categoryResultScreenPushAction} from 'src/routes/navigationActionCreators';
import {GET_PRODUCT_SEARCH_REQUEST} from 'src/redux/home/constants';
import {useDispatch, useSelector} from 'react-redux';
import {setUser} from '../../../redux/user/slice';
import {selectUser} from 'src/redux/user/selectors';
import {scale} from 'react-native-size-matters';

const theme = createCustomTheme();

const buttonPadding = {
  paddingHorizontal: scale(22.4),
  paddingVertical: scale(15),
};

interface Styles {
  linkItem: ViewStyle;
  container: ViewStyle;
  startButton: TextStyle;
  title: TextStyle;
  endButton: ViewStyle;
  circularContainer: ViewStyle;
  addressSelectButton: ViewStyle;
  radioButtonContainer: ViewStyle;
  activeRadioButton: ViewStyle;
  searchContainer: ViewStyle;
  searchWrapper: ViewStyle;
  searchInput: ViewStyle;
  searchIcon: ViewStyle;
  crossIcon: ViewStyle;
  addressIconContainer: ViewStyle;
}

type StartButtonIconType =
  | 'none'
  | 'back'
  | 'circular-back'
  | 'close'
  | 'advanced';

interface Props {
  title?: string;
  containerStyle?: StyleProp<ViewStyle> | undefined;
  titleStyle?: StyleProp<TextStyle> | undefined;
  startButtonIconType?: StartButtonIconType;
  containerBackgroundColor?: string;
  titleColor?: string;
  onEnterPress?: any;
  HeaderUserAddresses?: ReactElement;
  searchKey?: string;
  inputDisable?: boolean;
  cgb?: boolean;
}

interface RadioButtonProps {
  address: string;
  city: string;
}

export default function CustomHeader({
  title = '',
  containerStyle = {},
  titleStyle = {},
  startButtonIconType = 'none',
  containerBackgroundColor = colors.white,
  titleColor = colors.darkGreen,
  onEnterPress = () => console.log(''),
  HeaderUserAddresses,
  searchKey = '',
  cgb = true,
  inputDisable,
}: Props) {
  const navigation = useNavigation();
  const user = useSelector(selectUser);
  const [searchValue, setSearchValue] = useState<string>('');
  const dispatchStore = useDispatch();
  const userHasEdited = useRef(false);

  const styles = StyleSheet.create<Styles>({
    container: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      backgroundColor: containerBackgroundColor,
      borderBottomLeftRadius:
        startButtonIconType == 'advanced' ? scale(22.4) : 0,
      borderBottomRightRadius:
        startButtonIconType == 'advanced' ? scale(22.4) : 0,
    },
    startButton: {
      width: 80,
      ...buttonPadding,
    },
    title: {
      flexGrow: 1,
      alignSelf: 'center',
      textAlign: 'center',
      color: titleColor,
    },
    endButton: {
      width: 80,
    },
    circularContainer: {
      flexGrow: 1,
      alignItems: 'center',
      paddingBottom: scale(15),
      paddingHorizontal: scale(15),
      justifyContent: 'center',
    },
    addressSelectButton: {
      backgroundColor: colors.green500,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: scale(7.5) + 5,
      marginTop: scale(7.5),
      borderRadius: 9999,
    },
    radioButtonContainer: {
      flexDirection: 'row-reverse',
      justifyContent: 'space-between',
      paddingHorizontal: scale(15),
      paddingVertical: scale(7.5),
    },
    activeRadioButton: {
      borderColor: colors.primaryGreen,
      borderWidth: 1,
      backgroundColor: `${colors.primaryGreen}20`,
      borderRadius: 10,
    },
    linkItem: {
      paddingVertical: scale(15),
      paddingHorizontal: scale(15),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: 1,
      borderColor: colors.grey,
    },
    searchContainer: {
      marginHorizontal: 0,
      flexGrow: 1,
    },
    searchInput: {
      borderRadius: 9999,
      paddingLeft: scale(42.8),
      lineHeight: 0,
      paddingTop: Platform.OS === 'ios' ? 12 : 6,
    },
    searchWrapper: {
      width: '100%',
      marginTop: scale(7.5),
      position: 'relative',
      flexDirection: 'row',
    },
    searchIcon: {
      position: 'absolute',
      zIndex: 10,
      alignSelf: 'center',
      left: scale(15),
    },
    crossIcon: {
      position: 'absolute',
      zIndex: 10,
      alignSelf: 'center',
      right: scale(15),
    },
    addressIconContainer: {
      borderRadius: 9999,
      backgroundColor: colors.primaryGreen,
      padding: scale(7.5),
    },
  });

  const renderStartButtonIcon = useCallback(() => {
    switch (startButtonIconType) {
      case 'back':
        return <BackSVG />;
      case 'circular-back':
        return <CircularBackSVG />;
      case 'close':
        return <CloseSVG />;
      default:
        return <BackSVG />;
    }
  }, [startButtonIconType]);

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
    <View style={[styles.container, containerStyle]}>
      {startButtonIconType !== 'advanced' && (
        <>
          {startButtonIconType === 'none' ? (
            <View style={styles.startButton} />
          ) : cgb ? (
            <CustomTouchableSVG
              onPress={navigation.goBack}
              containerStyle={styles.startButton}>
              {renderStartButtonIcon()}
            </CustomTouchableSVG>
          ) : (
            <View style={styles.startButton} />
          )}
        </>
      )}
      {startButtonIconType !== 'advanced' && title && (
        <CustomText
          text={title}
          variant="titleBar"
          style={[styles.title, titleStyle]}
        />
      )}
      {startButtonIconType !== 'advanced' && <View style={styles.endButton} />}
      {startButtonIconType === 'advanced' && (
        <View style={styles.circularContainer}>
          <View style={{paddingTop: 12}}>
            <LogoSVG />
          </View>
          {HeaderUserAddresses !== undefined && HeaderUserAddresses}
          <View style={styles.searchWrapper}>
            <View style={styles.searchIcon}>
              <SearchSVG />
            </View>
            <CustomTextInput
              placeholder="Search Products"
              containerStyle={styles.searchContainer}
              inputStyle={styles.searchInput}
              value={searchValue}
              onChange={(e: any) => {
                setSearchValue(e);
                userHasEdited.current = true;
              }}
              inputProps={{
                onSubmitEditing: onEnterPress,
              }}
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
      )}
    </View>
  );
}
