import { EqualityFn } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import appApi from "./api";

export const store = configureStore({
  reducer: {
    [appApi.reducerPath]: appApi.reducer,
  },
  middleware: (getDefaultMiddleware: any) =>
    getDefaultMiddleware().concat(appApi.middleware),
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

declare module "react-redux" {
  function useDispatch(): any;
  function useSelector<T = unknown>(
    selector: (state: RootState) => T,
    equalityFn?: EqualityFn<T> | undefined
  ): T;
}

declare module "redux-root-state" {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  export interface DefaultRootState extends RootState {}
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  export interface DefaultAppDispatch extends AppDispatch {}
}
