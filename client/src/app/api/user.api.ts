import appApi from "./index";

export interface UserCredentials {
  id: string;
  token: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
}

export interface UpdateUser extends UserCredentials {
  newUser: Partial<User>;
}

export interface UpdatePassword extends UserCredentials {
  newPassword: string;
  oldPassword: string;
}

const extendedApi = appApi.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<User, UserCredentials>({
      query: ({ id, token }) => ({
        url: `/user/${id}`,
        headers: {
          "Content-Type": "application/json",
          accept: "text/plain",
          Authorization: `Bearer ${token}`,
        },
        method: "GET",
      }),
    }),

    getRole: builder.query<User, UserCredentials>({
      query: ({ id, token }) => ({
        url: `/user/${id}/role`,
        headers: {
          "Content-Type": "application/json",
          accept: "text/plain",
          Authorization: `Bearer ${token}`,
        },
        method: "GET",
      }),
    }),

    updateUser: builder.mutation<{ message: string }, UpdateUser>({
      query: ({ id, newUser, token }) => ({
        url: `/user/${id}`,
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          accept: "text/plain",
          Authorization: `Bearer ${token}`,
        },
        body: newUser,
      }),
    }),

    updatePassword: builder.mutation<{ message: string }, UpdatePassword>({
      query: ({ id, oldPassword, newPassword, token }) => ({
        url: `/user/password/${id}`,
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          accept: "text/plain",
          Authorization: `Bearer ${token}`,
        },
        body: { oldPassword, newPassword },
      }),
    }),

    deleteUser: builder.mutation<{ message: string }, UserCredentials>({
      query: ({ id, token }) => ({
        url: `/user/${id}`,
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          accept: "text/plain",
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

export const {
  useDeleteUserMutation,
  useGetRoleQuery,
  useGetUserQuery,
  useUpdateUserMutation,
  useUpdatePasswordMutation,
} = extendedApi;
