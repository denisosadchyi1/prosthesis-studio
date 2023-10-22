// Or from '@reduxjs/toolkit/query' if not using the auto-generated hooks
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// initialize an empty api service that we'll inject endpoints into later as needed
const appApi = createApi({
  reducerPath: "appApi",
  keepUnusedDataFor: 60 * 60,
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: () => ({}),
  tagTypes: ["Model"],
});

export default appApi;
