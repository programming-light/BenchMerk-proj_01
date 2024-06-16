import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    tabValue: ''
}

const tabSlice = createSlice({
    name: 'tabs',
    initialState,
    reducers: {
        setTabValue: (state, {payload}) => {
            state.tabValue = payload
        }
    }
});

export const { setTabValue} = tabSlice.actions

export default tabSlice.reducer