import { configureStore } from '@reduxjs/toolkit'
import tabSlice from './features/tabsAndModal/tabSlice'
import dropBoxSlice from './features/dropbox/dropBoxSlice'
import modalSlice from './features/tabsAndModal/modalSlice'
import { baseApi } from './features/baseApi/baseApi'
import addProjectSlice from './features/addProject/addProjectSlice'
import authSlice from './features/auth/authSlice'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    authSlice: authSlice,
    tabSlice,
    dropBoxSlice,
    modalSlice,
    addProjectSlice,
    // service: serviceSlice
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})
