import api from "../../../app/api/config";

export const updateUser = (
  userId: string,
  userObj: {
    firstName?: string;
    lastName?: string;
    password?: string;
    email?: string;
  }
) => api().put(`user/${userId}`, userObj);

export const getUserById = (userId: string): Promise<any> =>
  api().get(`user/${userId}`);
