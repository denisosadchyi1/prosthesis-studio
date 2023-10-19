import appApi from "./index";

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

const extendedApi = appApi.injectEndpoints({
  endpoints: (builder) => ({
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

export const { useSignInMutation, useSignUpMutation } = extendedApi;
