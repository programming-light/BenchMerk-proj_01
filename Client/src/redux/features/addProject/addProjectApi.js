import { baseApi } from "../baseApi/baseApi"

const addProjectApi = baseApi.enhanceEndpoints({ addTagTypes: ['AddProject', 'youtube'] }).injectEndpoints({
    endpoints: builder => ({

        getAllProjects: builder.query({
            query: () => "/projects",
            providesTags: ["AddProject"],
        }),
        getAllClients: builder.query({
            query: () => "/projects/clients",
            providesTags: ["AddProject"],
        }),

        postProject: builder.mutation({
            query: (body) => ({
                url: 'projects/add-project',
                method: 'POST',
                body,
            }),
            invalidatesTags: ["AddProject"]
        }),
        deleteProject: builder.mutation({
            query: (id) => ({
                url: 'projects/' + id,
                method: 'DELETE',
            }),
            invalidatesTags: ["AddProject"]
        }),
        getSingleProject: builder.mutation({
            query: (id) => ({
                url: 'projects/single_project/' + id,
                method: 'GET',
            }),
            providesTags: ["AddProject"]
        }),
        getSingleProject: builder.query({
            query: (id) => 'projects/single_project/' + id,
            providesTags: ["AddProject"]
        }),
        updateProject: builder.mutation({
            query: (body) => ({
                url: 'projects/update_project',
                method: 'PUT',
                body
            }),
            invalidatesTags: ["AddProject"]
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
export const { useGetYoutubeOauthMutation, usePostYoutubeVideoMutation, usePostProjectMutation, useGetAllProjectsQuery, useGetAllClientsQuery, useDeleteProjectMutation, useUpdateProjectMutation, useGetSingleProjectMutation, useGetSingleProjectQuery } = addProjectApi