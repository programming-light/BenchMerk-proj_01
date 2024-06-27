import { configureStore } from '@reduxjs/toolkit'
// import authSlice from './features/authSlice'
import { baseApi } from './features/baseApi/baseApi'
import tabSlice from './features/tabsAndModal/tabSlice'
import dropBoxSlice from './features/dropbox/dropBoxSlice'
import modalSlice from './features/tabsAndModal/modalSlice'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,

    // user: authSlice,
    tabSlice: tabSlice,
    dropBoxSlice: dropBoxSlice,
    modalSlice: modalSlice,
  },
})