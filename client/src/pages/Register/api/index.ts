import api from "../../../app/api/config";

export const auth = (userObj: {
  firstName?: string;
  lastName?: string;
  password?: string;
  email?: string;
}): Promise<any> => api().post(`/auth/register`, { ...userObj });
