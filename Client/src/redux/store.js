import { configureStore } from '@reduxjs/toolkit'
// import authSlice from './features/authSlice'
import { baseApi } from './features/baseApi/baseApi'
import tabSlice from './features/tabs/tabSlice'
import dropBoxSlice from './features/dropbox/dropBoxSlice'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,

    // user: authSlice,
    tabSlice: tabSlice,
    dropBoxSlice: dropBoxSlice
  },
})