import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationProp, RouteProp} from '@react-navigation/native';
import {Route} from './Route';
import {BasketScreen} from '../screens/BasketStack/BasketScreen';

export type BasketStackParamList = {
  [Route.BasketScreen]: NonNullable<object>;
};

export type BasketStackNavigation = NavigationProp<BasketStackParamList>;

export type BasketStackRouteProps<
  RouteName extends keyof BasketStackParamList,
> = RouteProp<BasketStackParamList, RouteName>;

const Stack = createNativeStackNavigator<BasketStackParamList>();

export default function BasketStack() {
  return (
    <Stack.Navigator
      initialRouteName={Route.BasketScreen}
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={Route.BasketScreen} component={BasketScreen} />
    </Stack.Navigator>
  );
}
