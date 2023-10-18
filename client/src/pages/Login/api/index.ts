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
