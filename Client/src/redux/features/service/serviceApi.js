import { baseApi } from "../baseApi/baseApi";

const serviceApi = baseApi.enhanceEndpoints({ addTagTypes: ['service'] }).injectEndpoints({
    endpoints: builder => ({
        getAllServices: builder.query({
            query: (query) => 'service' + query
        })
    })
})
export const { useGetAllServicesQuery } = serviceApi