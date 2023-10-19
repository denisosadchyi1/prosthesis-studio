import appApi from "./index";

export interface UpdateUser {
  firstName: string;
  lastName: string;
  email: string;
}

const extendedApi = appApi.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<UpdateUser, { id: string; token: string }>({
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

    updateUser: builder.mutation<
      { message: string },
      { id: string; newUser: Partial<UpdateUser>; token: string }
    >({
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

    deleteUser: builder.mutation<
      { message: string },
      { id: string; token: string }
    >({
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

export const { useDeleteUserMutation, useGetUserQuery, useUpdateUserMutation } =
  extendedApi;
