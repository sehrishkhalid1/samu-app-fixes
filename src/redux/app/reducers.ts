import type {CaseReducer, PayloadAction} from '@reduxjs/toolkit';
import {appInitialState, AppState} from './initialState';

export const setAppReducer: CaseReducer<
  AppState,
  PayloadAction<Partial<AppState>>
> = (state: AppState, {payload}) => ({
  ...state,
  ...payload,
});

export const resetAppReducer: CaseReducer<
  AppState,
  PayloadAction<undefined>
> = () => ({...appInitialState});
