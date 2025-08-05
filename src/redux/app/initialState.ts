export interface App {}

export interface AppState {
  app: App;
  isLoading: boolean;
  error: Error | null;
}

export const appInitialState: AppState = {
  app: {},
  isLoading: false,
  error: null,
};
