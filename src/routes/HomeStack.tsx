import {NavigationProp, RouteProp} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {CategoryResultScreen} from 'src/screens/BrowseStack/CategoryResultScreen';
import {HomeScreen} from 'src/screens/HomeStack/HomeScreen';
import {Route} from './Route';
import ProductDetails from 'src/screens/HomeStack/ProductDetails';

export type HomeStackParamList = {
  [Route.ProductDetails]: NonNullable<object>;
  [Route.HomeScreen]: NonNullable<object>;
  [Route.AddressScreen]: NonNullable<object>;
  [Route.LocationScreen]: NonNullable<object>;
  [Route.CategoryResultScreen]: NonNullable<object>;
};

export type HomeStackNavigation = NavigationProp<HomeStackParamList>;

export type HomeStackRouteProps<RouteName extends keyof HomeStackParamList> =
  RouteProp<HomeStackParamList, RouteName>;

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={Route.ProductDetails} component={ProductDetails} />
      <Stack.Screen name={Route.HomeScreen} component={HomeScreen} />
      <Stack.Screen
        name={Route.CategoryResultScreen}
        component={CategoryResultScreen}
      />
    </Stack.Navigator>
  );
};

export default HomeStack;
