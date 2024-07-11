import { baseApi } from "../baseApi/baseApi";

const authApi = baseApi
  .enhanceEndpoints({ addTagTypes: ["User"] })
  .injectEndpoints({
    endpoints: (builder) => ({
      getUserByToken: builder.query({
        query: () => "/users/getMe",
        providesTags: ["User"],
      }),

      getSingleUser: builder.query({
        query: (id) => `/users/user/${id}`,
        providesTags: ["User"],
      }),

      // loginUser: builder.mutation({
      //   query: (body) => ({
      //     url: "/users/login",
      //     method: "POST",
      //     body: body,
      //   }),

      //   invalidatesTags: ["User"],
      // }),

      registerUser: builder.mutation({
        query: (body) => ({
          url: "/users/register-user",
          method: "POST",
          body: body,
        }),

        invalidatesTags: ["User"],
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
        query: ({ id, body }) => ({
          url: `/users/user/${id}`,
          method: "PUT",
          body: body,
        }),

        invalidatesTags: ["User"],
      }),
    }),
  });

export const { useRegisterUserMutation } = authApi;
