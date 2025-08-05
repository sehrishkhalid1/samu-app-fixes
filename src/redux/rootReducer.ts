import {combineSlices} from '@reduxjs/toolkit';
import {appSlice} from './app/slice';
import {userSlice} from './user/slice';
import {categorySlice} from './category/slice';
import {homeSlice} from './home/slice';
import {settingsSlice} from './settings/slice';

export const rootReducer = combineSlices(
  homeSlice,
  appSlice,
  userSlice,
  categorySlice,
  settingsSlice,
);
