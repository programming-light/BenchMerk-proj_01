import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logOut, setCredentials } from "../auth/authSlice";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useNavigate } from "react-router-dom";
import useLogout from "@/utility/Hooks/useLogout";


// constant variables 
const token = decryptDataFromStore('acToken') || ''
// const token = selectCurrentToken

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_SERVER_BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    // const token = getToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }else{
      headers.set('Content-Type', 'application/json');
    }
    return headers;
  },
});



const baseQueryWithReOauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
   const {handleLogout} = useLogout()
   handleLogout()
  }
  return result;
};


export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReOauth,
  endpoints: (builder) => ({

    login: builder.mutation({
      query: (credentials) => ({
        url: '/users/login',
        method: 'POST',
        body: credentials,
      }),
      providesTags: ['User'],
      transformResponse: (response) => {
        return response;
      },
      onCacheEntryAdded: async (arg, { dispatch, cacheDataLoaded, cacheEntryRemoved }) => {
        try {
          const { data } = await cacheDataLoaded;
          console.log("🚀 ~ onCacheEntryAdded: ~ data:", data)
          dispatch(setCredentials(data));
        } catch (err){
          console.log("inside the cache entry added :" , err)
          // handle error if needed
        }
        await cacheEntryRemoved;
      },
    }),
  }),
});

export const { useLoginMutation} = baseApi;
