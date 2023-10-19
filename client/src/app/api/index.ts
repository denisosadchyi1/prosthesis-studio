import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface SignUpRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

const appApi = createApi({
  reducerPath: "appApi",
  keepUnusedDataFor: 60 * 60,
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    test: builder.query<any, any>({
      queryFn: () => ({
        data: "test",
      }),
    }),
    signIn: builder.mutation<NewUserObj, SignInRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
    signUp: builder.mutation<NewUserObj, SignUpRequest>({
      query: (newUser) => ({
        url: "auth/sign-up",
        method: "POST",
        body: newUser,
      }),
    }),
  }),
});

export const { useTestQuery, useSignInMutation, useSignUpMutation } = appApi;

export default appApi;
