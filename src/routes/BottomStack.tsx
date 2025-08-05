import React from 'react';
import {ImageStyle, Platform, StyleSheet} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
} from '@react-navigation/native';
import {colors} from 'src/theme/colors';
import {createCustomTheme} from 'src/theme/createCustomTheme';
import AccountStack from './AccountStack';
import HomeStack from './HomeStack';
import HomeSVG from 'assets/svg/HomeSVG';
import HomeActiveSVG from 'assets/svg/HomeActiveSVG';
import BrowseSVG from 'assets/svg/BrowseSVG';
import BrowseActiveSVG from 'assets/svg/BrowseActiveSVG';
import BasketSVG from 'assets/svg/BasketSVG';
import UserSVG from 'assets/svg/UserSVG';
import UserActiveSVG from 'assets/svg/UserActiveSVG';
import BasketStack from './BasketStack';
import BrowseStack from './BrowseStack';
import AuthStack, {AuthStackNavigation} from './AuthStack';
import {Route} from './Route';
import {AddressScreen} from 'src/screens/AuthStack/AddressScreen';
import {LocationScreen} from 'src/screens/AuthStack/LocationScreen';
import {useReduxSelector} from 'src/redux';
import {setCreateAccountForm} from 'src/redux/user/slice';
import {useDispatch} from 'react-redux';

interface Styles {
  iconSize: ImageStyle;
}

interface routeParams {
  name: string;
}

interface tabNavigatorProps {
  route: routeParams;
}

interface tabIconProps {
  focused: boolean;
}

const theme = createCustomTheme();

const styles = StyleSheet.create<Styles>({
  iconSize: {
    width: 24,
    height: 24,
  },
});

export type BottomStackParamList = {};

export type BottomStackNavigation = NavigationProp<BottomStackParamList>;

export type BottomStackRouteProps<
  RouteName extends keyof BottomStackParamList,
> = RouteProp<BottomStackParamList, RouteName>;

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  const user = useReduxSelector(str => str.user);
  const dispatchStore = useDispatch();
  return (
    <Tab.Navigator
      screenOptions={({route}: tabNavigatorProps) => ({
        tabBarStyle: {
          height: Platform.OS === 'android' ? 75 : 95,
          paddingTop: 5,
        },
        tabBarActiveTintColor: colors.primaryGreen,
        tabBarInactiveTintColor: colors.darkGreen,
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: 'bold',
        },
        tabBarIcon: ({focused}: tabIconProps) => {
          let icon;

          switch (route.name) {
            case 'Home':
              icon = focused ? (
                <HomeActiveSVG width={26} height={26} />
              ) : (
                <HomeSVG width={26} height={26} />
              );
              break;
            case 'Browse':
              icon = focused ? (
                <BrowseActiveSVG width={26} height={26} />
              ) : (
                <BrowseSVG width={26} height={26} />
              );
              break;
            case 'Basket':
              icon = <BasketSVG width={26} height={26} />;
              break;
            case 'Account':
              icon = focused ? (
                <UserActiveSVG width={26} height={26} />
              ) : (
                <UserSVG width={26} height={26} />
              );
              break;
          }

          return icon;
        },
      })}>
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={() => ({
          headerShown: false,
          tabBarLabel: 'Home',
        })}
      />
      <Tab.Screen
        name="Browse"
        component={BrowseStack}
        options={() => ({
          headerShown: false,
          tabBarLabel: 'Browse',
        })}
      />
      <Tab.Screen
        name="Basket"
        component={BasketStack}
        options={() => ({
          headerShown: false,
          tabBarLabel: 'Basket',
        })}
      />
      <Tab.Screen
        listeners={({navigation, route}) => ({
          tabPress: e => {
            e.preventDefault();
            if (user?.isGuest) {
              dispatchStore(setCreateAccountForm({isGuest: false}));
            } else {
              navigation.navigate('Account');
            }
          },
        })}
        options={({route}) => ({
          headerShown: false,
          tabBarLabel: 'Account',
        })}
        name="Account"
        component={AccountStack}
      />
    </Tab.Navigator>
  );
};

const Stack = createNativeStackNavigator();
export default function BottomStack() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="tab">
      <Stack.Screen name="tab" component={BottomTab} />
      <Stack.Screen name="AuthStack" component={AuthStack} />
      <Stack.Screen name={Route.AddressScreen} component={AddressScreen} />
      <Stack.Screen name={Route.LocationScreen} component={LocationScreen} />
    </Stack.Navigator>
  );
}
