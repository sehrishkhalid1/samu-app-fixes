/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {SENTRY_DSN} from '@env';
import {NavigationContainer} from '@react-navigation/native';
import * as Sentry from '@sentry/react-native';
import {ThemeProvider} from '@shopify/restyle';
import React from 'react';
import {LogBox} from 'react-native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {CustomToast} from './components/shared/CustomToast';
import store, {persistor} from './redux';
import {navigationRef} from './routes/RootNavigation';
import RootStack from './routes/RootStack';
import {createCustomTheme} from './theme/createCustomTheme';

Sentry.init({
  dsn: SENTRY_DSN,
});

LogBox.ignoreAllLogs();

const App = () => {
  const theme = createCustomTheme();

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <ThemeProvider theme={theme}>
          <NavigationContainer ref={navigationRef}>
            <RootStack />
            <CustomToast />
          </NavigationContainer>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
};

export default Sentry.wrap(App);
