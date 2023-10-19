import axios, { AxiosRequestConfig } from "axios";
import { AuthResponse } from "../../Register/api";
const API_URL = "http://localhost:5000";
export const userLogin = async (
  body: {
    email: string;
    password: string;
  },
  axiosConfig?: AxiosRequestConfig
) => {
  const params: AxiosRequestConfig = {
    method: "POST",
    url: `${API_URL}/api/auth/login`,
    data: {
      password: body.password,
      email: body.email,
    },
  };

  const response = await axios.request<AuthResponse>({
    ...params,
    ...axiosConfig,
  });

  localStorage.setItem("token", response.data.token);

  return response.data;
};

// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const signInApi = createApi({
//   baseQuery: fetchBaseQuery({ baseUrl: "/api/auth" }),
//   endpoints: (builder) => ({
//     signIn: builder.mutation({
//       query: (credentials) => ({
//         url: "/login",
//         method: "POST",
//         body: credentials,
//       }),
//     }),
//   }),
// });

// export const { useSignInMutation } = signInApi;
