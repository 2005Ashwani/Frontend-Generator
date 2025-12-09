import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/AuthanticationSlice"

export const store = configureStore({
  reducer: {
    auth:authReducer,
  },
});
