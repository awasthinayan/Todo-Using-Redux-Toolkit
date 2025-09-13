import { createSlice } from "@reduxjs/toolkit";

const slicer = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({
        id: Date.now(),
        text: action.payload,
        iscompleted: false,
      });
    },
    removeTodo: (state, action) => {
      return state.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.iscompleted = !todo.iscompleted;
      }
    },
  },
});

export const { addTodo, removeTodo, toggleTodo } = slicer.actions;

export default slicer.reducer;
