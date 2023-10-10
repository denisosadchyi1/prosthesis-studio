import api from "../../../app/api/config";

export const userLogin = (userObj: {
  firstName?: string;
  lastName?: string;
  password?: string;
  email?: string;
}): Promise<any> => api().post(`/auth/login`, { ...userObj });
