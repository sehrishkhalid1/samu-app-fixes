import {createSlice} from '@reduxjs/toolkit';
import {appInitialState} from './initialState';
import {APP} from './constants';
import {resetAppReducer, setAppReducer} from './reducers';

export const appSlice = createSlice({
  name: APP,
  initialState: appInitialState,
  reducers: {
    setApp: setAppReducer,
    resetApp: resetAppReducer,
  },
});

export const {setApp, resetApp} = appSlice.actions;
export default appSlice.reducer;
