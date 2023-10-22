import appApi from "./index";

type GetModelProps = {
  userId: string;
  modelId: string;
  customModelId: string;
};

const extendedApi = appApi.injectEndpoints({
  endpoints: (builder) => ({
    createModel: builder.mutation<any, any>({
      query: (model) => ({
        url: "/models/create",
        method: "POST",
        body: model,
      }),
      invalidatesTags: ["Model"],
    }),
    getModelById: builder.query<any, GetModelProps>({
      query: ({ userId, modelId, customModelId }) => ({
        url: `/models/${userId}/${modelId}/${customModelId}`,
      }),
    }),
    getModels: builder.query<any, { userId: string }>({
      query: ({ userId }) => ({
        url: `/models/${userId}/`,
      }),
      providesTags: ["Model"],
    }),
    deleteModel: builder.mutation<any, GetModelProps>({
      query: (data) => ({
        url: `/models/delete`,
        method: "DELETE",
        body: data,
      }),
      invalidatesTags: ["Model"],
    }),
  }),
});

export const {
  useCreateModelMutation,
  useGetModelByIdQuery,
  useGetModelsQuery,
  useDeleteModelMutation,
} = extendedApi;
