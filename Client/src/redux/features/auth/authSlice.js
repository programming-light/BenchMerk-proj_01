import { decryptDataFromStore, encryptDataAndStore, removeFromStore } from '@/utility/encryptAnDycript';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  msg: '',
  user: '',
  token: '',
  avatar: 'https://i.ibb.co/5xJKVLp/image.png',
  loading: true
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.avatar = action.payload?.avatar || 'https://i.ibb.co/5xJKVLp/image.png'
    },
    logOut: (state) => {
      state.user = null
      state.token = null
      state.avatar = null
    },
    setLoading: (state, {payload})=>{
      state.loading = payload
    }
  },
})

export const { setCredentials, logOut , setLoading} = authSlice.actions

export default authSlice.reducer
