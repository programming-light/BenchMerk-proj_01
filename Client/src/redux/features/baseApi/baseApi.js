import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logOut, setCredentials } from "../auth/authSlice";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useNavigate } from "react-router-dom";
import useLogout from "@/utility/Hooks/useLogout";


// constant variables 
const token = decryptDataFromStore('acToken') || ''
// const token = selectCurrentToken

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_SERVER_BASE_URL, //import.meta.env.VITE_SERVER_BASE_URL
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    // const token = getToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    } else {
      headers.set('Content-Type', 'application/json');
    }
    return headers;
  },
});



const baseQueryWithReOauth = async (args, api, extraOptions) => {
  // const { handleLogout } = useLogout();
  let result = await baseQuery(args, api, extraOptions);
  const state = api.getState().auth;
  if (result.error && result.error.status === 401) {
    if (state.token) {
      api.dispatch(logOut());
    }
  }
  return result;
};


export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReOauth,
  endpoints: (builder) => ({
  }),
});

export const { } = baseApi;
