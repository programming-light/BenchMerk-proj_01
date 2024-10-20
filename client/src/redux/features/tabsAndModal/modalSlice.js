import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  openModalId: null,
};

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.openModalId = action.payload;
    },
    closeModal: (state) => {
      state.openModalId = null;
    },
    resetModal: (state) => {
      state.openModalId = null;
    }
  },
});

export const { openModal, closeModal, resetModal } = modalSlice.actions;
export default modalSlice.reducer;
