import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    attended: [],
    checkedAttended: []
}
const attendanceSlice = createSlice({
    name: "attendance",
    initialState,
    reducers: {
        setAttendance: (state, { payload }) => {
            state.attended = [...state.attended, payload]
        },
        setAttendanceAll: (state, { payload }) => {
            state.attended = payload
        },
        setCheckedAttended: (state, { payload }) => {
            state.checkedAttended = payload
        }
    }
});

export const { setAttendance, setAttendanceAll, setCheckedAttended } = attendanceSlice.actions

export default attendanceSlice.reducer