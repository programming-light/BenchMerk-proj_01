import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logOut, setCredentials } from "../auth/authSlice";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useNavigate } from "react-router-dom";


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
    }
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});



const baseQueryWithReOauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    api.dispatch(logOut());
    const navigate = useNavigate();
    navigate('/login');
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
