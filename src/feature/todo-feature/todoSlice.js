import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{id: 1, text: "Go to market"}],
    editingTodo: null
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(), text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload)
        },
        updateTodo: (state, action) => {
            // console.log(state)
            const {text, id} = action.payload
            let newTodo = state.todos.find(todo => todo.id === id)
            if(newTodo){
                newTodo.id = id
                newTodo.text = text
            }
        },
        setUpdateTodo: (state, action) => {
            state.editingTodo = action.payload
        },
        clearEditTodo: (state, action) => {
            state.editingTodo = null
        }
    }
})


export const { addTodo, removeTodo, updateTodo, setUpdateTodo, clearEditTodo } = todoSlice.actions; // individual reducer to use in component
export default todoSlice.reducer; // whole reducer to use in store to let the store know about which mathods will be used to change state
