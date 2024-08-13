import { baseApi } from "../baseApi/baseApi";

const serviceApi = baseApi.enhanceEndpoints({ addTagTypes: ['Service'] }).injectEndpoints({
  endpoints: builder => ({
    // Fetch all services
    getAllServices: builder.query({
      query: (query) => 'service',
      providesTags: ['Service']
    }),
    // Fetch a single service by ID
    getSingleService: builder.query({
      query: (id) => `/service/${id}`,
      providesTags: ['Service'],
    }),

    // Create a new service
    postService: builder.mutation({
      query: (newService) => ({
        url: '/service',
        method: 'POST',
        body: newService,
      }),
      invalidatesTags: ['Service'],
    }),

    // Update an existing service
    updateService: builder.mutation({
      query: ({ id, updatedService }) => ({
        url: `/service/${id}`,
        method: 'PUT',
        body: updatedService,
      }),
      invalidatesTags: ['Service'],
    }),

    // Delete a service by ID
    deleteService: builder.mutation({
      query: (id) => ({
        url: `/service/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Service'],
    }),
  }),
});

export const {
  useGetAllServicesQuery,
  useGetSingleServiceQuery,
  usePostServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation
} = serviceApi;
