import { baseApi } from "../baseApi/baseApi";

const attendanceApi = baseApi.enhanceEndpoints({ addTagTypes: ['attendance'] }).injectEndpoints({
    endpoints: builder => ({
        getAllAttendee: builder.query({
            query: (query) => query ? `attendance?cDate=${query}` : "attendance",
            providesTags: ["attendance"],
        }),
        getAllUserMonthlyAttendance: builder.query({
            query: (date) => date ? `attendance/all-users/month?date=${date}` : "attendance/all-users/month",
            providesTags: ["attendance"],
        }),
        getSingleUserMonthlyAttendance: builder.query({
            query: ({ date, id }) => `attendance/single-user/month?date=${date}&id=${id}`,
            providesTags: ["attendance"],
        }),

        postAttendee: builder.mutation({
            query: (body) => ({
                url: '/attendance',
                method: 'POST',
                body,
            }),
            invalidatesTags: ["attendance"]
        }),

        updateAttendee: builder.mutation({
            query: (body) => ({
                url: '/attendance',
                method: 'PUT',
                body,
            }),
            invalidatesTags: ["attendance"]
        }),

        deleteAttendee: builder.mutation({
            query: ({ date, user_id }) => ({
                url: `attendance/delete?date=${date}&user_id=${user_id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["attendance"]
        }),

        getSingleAttendee: builder.mutation({
            query: (id) => ({
                url: 'attendance/single/' + id,
                method: 'GET',
            }),
            providesTags: ["attendance"]
        }),

    })
})


export const { useGetAllAttendeeQuery, useGetSingleAttendeeMutation, usePostAttendeeMutation, useUpdateAttendeeMutation,
    useGetAllUserMonthlyAttendanceQuery, useGetSingleUserMonthlyAttendanceQuery, useDeleteAttendeeMutation } = attendanceApi