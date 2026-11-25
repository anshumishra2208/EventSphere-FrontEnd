import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
    name: "filter",
    initialState: {
        search: "",
        format: "",
        isPaid: "",
        category: ""
    },
    reducers: {
        setFormat(state, action) {
            state.format = action.payload;
        },
        setIsPaid(state, action) {
            state.isPaid = action.payload
        }
    }

})

export const { setFormat, setIsPaid } = filterSlice.actions
export default filterSlice.reducer