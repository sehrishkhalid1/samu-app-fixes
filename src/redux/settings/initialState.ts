export interface Settings {}

export interface SettingState {
  isOnBoard: boolean;
}

export const appInitialState: SettingState = {
  isOnBoard: false,
};
