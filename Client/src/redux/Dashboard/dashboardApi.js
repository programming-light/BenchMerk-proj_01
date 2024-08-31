import { baseApi } from "../features/baseApi/baseApi";

const dashboardApi = baseApi.enhanceEndpoints({ addTagTypes: ['dashboard', 'Service', 'User', 'AddProject'] }).injectEndpoints({
    endpoints: builder => ({
        getDashboardData: builder.query({
            query: () => '/dashboard',
            providesTags: ['dashboard', 'Service', 'User', 'AddProject']
        })
    })
})

export const { useGetDashboardDataQuery } = dashboardApi