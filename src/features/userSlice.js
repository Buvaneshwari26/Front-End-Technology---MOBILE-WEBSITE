import { createSlice } from "@reduxjs/toolkit";

const initialState = null;

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    registerUser: (state, action) => action.payload,
    logoutUser: () => null,
  },
});

export const { registerUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
