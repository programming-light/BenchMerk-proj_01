import { baseApi } from "../baseApi/baseApi";

const attendanceApi = baseApi.enhanceEndpoints({ addTagTypes: ['attendance', 'weekend'] }).injectEndpoints({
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
            query: (data) => `attendance/single-user/month?date=${data?.date}&id=${data?.id}`,
            providesTags: ["attendance"],
        }),

        fetchSingleUserMonthlyAttendance: builder.mutation({
            query: ({ date, id }) => ({
                url: `attendance/single-user/month?date=${date}&id=${id}`,
                method: 'GET',
            }),
        }),
        checkIsWeekend: builder.mutation({
            query: (body) => ({
                url: `/attendance/is-weekend`,
                body
            }),
            providesTags: ['attendance', 'weekend']
        }),
        getIsWeekend: builder.query({
            query: (date) => `/attendance/is-weekend${date ? '?date=' + date : ''}`,
            providesTags: ['attendance', 'weekend']
        }),
        requestForAttendance: builder.mutation({
            query: (body) => ({
                url: `/attendance/requests-attendance`,
                method: 'POST',
                body
            }),
            invalidatesTags: ['attendance']
        }),
        setTodayWeekend: builder.mutation({
            query: (body) => ({
                url: '/attendance/set-weekend',
                method: 'POST',
                body
            }),
            invalidatesTags: ['attendance', 'weekend']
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
        deleteAttendanceSheet: builder.mutation({
            query: (body) => ({
                url: `attendance/attendance-sheet/delete`,
                method: 'DELETE',
                body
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


export const { useGetAllAttendeeQuery, useSetTodayWeekendMutation, useGetIsWeekendQuery, useGetSingleUserMonthlyAttendanceQuery, useRequestForAttendanceMutation, useCheckIsWeekendMutation, usePostAttendeeMutation, useUpdateAttendeeMutation, useFetchSingleUserMonthlyAttendanceMutation,
    useGetAllUserMonthlyAttendanceQuery, useDeleteAttendeeMutation, useDeleteAttendanceSheetMutation } = attendanceApi