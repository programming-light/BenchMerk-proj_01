import { baseApi } from "../baseApi/baseApi";

const serviceApi = baseApi.enhanceEndpoints({ addTagTypes: ['service'] }).injectEndpoints({
  endpoints: builder => ({
    // Fetch all services
    getAllServices: builder.query({
      query: () => 'service',
      providesTags: ['service']
    }),
    getAllServicesTitleId: builder.query({
      query: () => '/service/title&id',
      providesTags: ['service']
    }),
    // Fetch a single service by ID
    getSingleService: builder.query({
      query: (id) => `/service/${id}`,
      providesTags: ['service'],
    }),

    // Create a new service
    postService: builder.mutation({
      query: (body) => ({
        url: '/service',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['service'],
    }),

    // Update an existing service
    updateService: builder.mutation({
      query: (body) => ({
        url: `/service`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['service'],
    }),

    // Delete a service by ID
    deleteService: builder.mutation({
      query: (id) => ({
        url: `/service/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['service'],
    }),
  }),
});

export const {
  useGetAllServicesQuery,
  useGetSingleServiceQuery,
  useGetAllServicesTitleIdQuery,
  usePostServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation
} = serviceApi;
