import { baseApi } from "../baseApi/baseApi";

const serviceApi = baseApi.enhanceEndpoints({ addTagTypes: ['Service'] }).injectEndpoints({
  endpoints: builder => ({
    // Fetch all services
    getAllServices: builder.query({
      query: () => 'service',
      providesTags: ['Service']
    }),
    getAllServicesTitleId: builder.query({
      query: () => '/service/title&id',
      providesTags: ['Service']
    }),
    // Fetch a single service by ID
    getSingleService: builder.query({
      query: (id) => `/service/${id}`,
      providesTags: ['Service'],
    }),

    // Create a new service
    postService: builder.mutation({
      query: (body) => ({
        url: '/service',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Service', 'dashboard'],
    }),

    // Update an existing service
    updateService: builder.mutation({
      query: (body) => ({
        url: `/service`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Service', 'dashboard'],
    }),

    // Delete a service by ID
    deleteService: builder.mutation({
      query: (id) => ({
        url: `/service/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Service', 'dashboard'],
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
