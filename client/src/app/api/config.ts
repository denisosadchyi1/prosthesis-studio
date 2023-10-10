import axios from "axios";
import { history } from "common/containers/history";

// const API_URL = 'http://localhost:5000/api/';
const API_URL = process.env.REACT_APP_API || "api/";

const api = (
  baseUrl = API_URL,
  baseAccept = "text/plain",
) => {
  const isAuth = JSON.parse(localStorage.getItem("userData"));
  const userDataTest = JSON.parse(localStorage.getItem("userData"));
  const token = isAuth && userDataTest.token ? userDataTest.token : null;
  const API = axios.create({
    baseURL: baseUrl,
    headers: {
      "Content-Type": "application/json",
      accept: baseAccept,
      Authorization: `Bearer ${token}`,
    },
  });
  API.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error?.response?.status === 401) {
        history.push("/");
      }
      return Promise.reject(error);
    }
  );

  return API;
};

export default api;
