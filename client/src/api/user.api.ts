import api from "./config";

export const updateUser = (
  userId: string,
  userObj: {
    firstName?: string;
    lastName?: string;
    password?: string;
    email?: string;
  }
) => api().put(`user/${userId}`, userObj);
