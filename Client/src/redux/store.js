import { configureStore } from '@reduxjs/toolkit'
// import authSlice from './features/authSlice'
import { baseApi } from './features/baseApi/baseApi'
import tabSlice from './features/tabs/tabSlice'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,

    // user: authSlice,
    tabSlice: tabSlice

  },
})