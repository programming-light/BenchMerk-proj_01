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
          url: "/users/auth/request-reset-password",
          method: "POST",
          body,
        }),

        invalidatesTags: ["User"],
      }),

      resetPassword: builder.mutation({
        query: ({ token, newPassword }) => ({
          url: `/users/auth/reset-password/${token}`,
          method: 'POST',
          body: { newPassword },
        }),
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

export const { useRegisterUserMutation, useGetAllUsersQuery, useForgetPassUserMutation, useResetPasswordMutation, useUpdateUserMutation, useLoginMutation, useDeleteUserMutation } = authApi;
