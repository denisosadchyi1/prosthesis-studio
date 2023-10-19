import axios, { AxiosRequestConfig } from "axios";

const API_URL = "http://localhost:5000";

export interface AuthResponse {
  email: string;
  phone: string;
  lastName: string;
  userId: string;
  firstName: string;
  token: string;
  message: string;
}

interface AuthBody {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}
export const auth = async (
  body: AuthBody,
  axiosConfig?: AxiosRequestConfig
) => {
  const params: AxiosRequestConfig = {
    method: "POST",
    url: `${API_URL}/api/auth/sign-up`,
    data: body,
  };

  const response = await axios.request<AuthResponse>({
    ...params,
    ...axiosConfig,
  });

  localStorage.setItem("token", response.data.token);

  return response.data;
};
