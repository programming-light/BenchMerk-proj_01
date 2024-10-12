import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    dropBoxStatus: false,
}

const dropBoxSlice = createSlice({
    name: 'dropbox Storage',
    initialState,
    reducers: {
        setDropboxStatus: (state, { payload }) => {
            state.dropBoxStatus = payload
        }
    }
});

export const { setDropboxStatus } = dropBoxSlice.actions

export default dropBoxSlice.reducer