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
    setCredentials: (state, { payload }) => {
      state.user = payload.user
      state.token = payload.token
      state.avatar = payload?.user?.avatar || 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg'
    },
    logOut: (state) => {
      // localStorage.clear();
      state.user = null
      state.token = null
      state.avatar = null
    },
    setLoading: (state, { payload }) => {
      state.loading = payload
    }
  },
})

export const { setCredentials, logOut, setLoading } = authSlice.actions

export default authSlice.reducer
