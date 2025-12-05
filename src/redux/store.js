import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../feature/todo-feature/todoSlice";

export const store = configureStore({
    reducer: todoReducer
})