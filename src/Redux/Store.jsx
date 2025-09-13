import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Redux/SliceCreator";

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
});
