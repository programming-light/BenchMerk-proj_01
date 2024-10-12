import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    service: {
      title: '',
      img: '',
      description: '',
      subServices: [],
      details: []
    },
    allServices: [],
    statusOptions: ['Publish', 'Pending'],
    loading: false,
    error: null,
}

const serviceSlice = createSlice({
  name: "serviceSlice",
  initialState,
  reducers: {
    setService: (state, { payload }) => {
      state.service = payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(apiSlice.endpoints.getAllServices.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(apiSlice.endpoints.getAllServices.matchFulfilled, (state, action) => {
        state.loading = false;
        state.allServices = action.payload.data;
      })
      .addMatcher(apiSlice.endpoints.getAllServices.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addMatcher(apiSlice.endpoints.deleteService.matchFulfilled, (state, action) => {
        state.allServices = state.allServices.filter(service => service._id !== action.meta.arg);
      })
      .addMatcher(apiSlice.endpoints.updateService.matchFulfilled, (state, action) => {
        const index = state.allServices.findIndex(service => service._id === action.payload.data._id);
        state.allServices[index] = action.payload.data;
      });
  },
});

export const {setService} = serviceSlice.actions

export default serviceSlice.reducer