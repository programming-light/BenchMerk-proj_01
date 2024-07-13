import { baseApi } from "../baseApi/baseApi"

const addProjectApi = baseApi.enhanceEndpoints({ addTagTypes: ['AddProject', 'youtube'] }).injectEndpoints({
    endpoints: builder => ({

        postProject: builder.mutation({
            query:(body)=>({
                url: 'projects/add-project',
                method: 'POST',
                body,
            })
        }),
        // Youtube Api 
        // Youtube Oauth2.0
        getYoutubeOauth: builder.mutation({
            query: () => ({
                url: 'project/youtube/auth-url',
                method: 'POST',
            }),
            providesTags: ['youtube'],
        }),

        // Upload Youtube Video
        postYoutubeVideo: builder.mutation({
            query: (data) => ({
                url: 'project/youtube/upload',
                method: 'POST',
                headers: { 'Content-Type': 'multipart/form-data' },
                body: data
            })
        })
    })
})
export const { useGetYoutubeOauthMutation, usePostYoutubeVideoMutation, usePostProjectMutation } = addProjectApi