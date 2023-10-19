import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const appApi = createApi({
  reducerPath: "appApi",
  keepUnusedDataFor: 60 * 60,
  baseQuery: fetchBaseQuery({}),
  endpoints: (builder) => ({
    test: builder.query<any, any>({
      queryFn: () => ({
        data: "test",
      }),
    }),
  }),
});

export const { useTestQuery } = appApi;

export default appApi;
