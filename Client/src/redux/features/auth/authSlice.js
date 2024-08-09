import { decryptDataFromStore, encryptDataAndStore, removeFromStore } from '@/utility/encryptAnDycript';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  msg: '',
  user: '',
  token: '',
  avatar: 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg',
  loading: true
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.avatar = action.payload?.user?.avatar || 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg'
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
