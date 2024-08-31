import { baseApi } from "../baseApi/baseApi";

const authApi = baseApi
  .enhanceEndpoints({ addTagTypes: ["User"] })
  .injectEndpoints({
    endpoints: (builder) => ({
      login: builder.mutation({
        query: (credentials) => ({
          url: '/users/login',
          method: 'POST',
          body: credentials,
        }),
        providesTags: ['User'],

      }),
      getUserByToken: builder.query({
        query: () => "/users/getMe",
        providesTags: ["User"],
      }),
      getAllUsers: builder.query({
        query: () => '/users',
        providesTags: ["User"],
      }),
      getSingleUser: builder.query({
        query: (id) => `/users/user/${id}`,
        providesTags: ["User"],
      }),

      registerUser: builder.mutation({
        query: (body) => ({
          url: "/users/register-user",
          method: "POST",
          body: body,
        }),

        invalidatesTags: ["User", 'dashboard'],
      }),

      forgetPassUser: builder.mutation({
        query: (body) => ({
          url: "/users/forgot-pass",
          method: "POST",
          body: body,
        }),

        invalidatesTags: ["User"],
      }),

      resetPasswordUser: builder.mutation({
        query: (body) => ({
          url: "/users/reset-pass",
          method: "PUT",
          body: body,
        }),

        invalidatesTags: ["User"],
      }),

      updateUser: builder.mutation({
        query: (body) => ({
          url: `/users/update`,
          method: "PUT",
          body,
        }),
        invalidatesTags: ["User", 'dashboard'],
      }),

      deleteUser: builder.mutation({
        query: (id) => ({
          url: `/users/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["User"],
      }),
    }),
  });

export const { useRegisterUserMutation, useGetAllUsersQuery, useUpdateUserMutation, useLoginMutation, useDeleteUserMutation } = authApi;
