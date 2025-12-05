import React, { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { removeTodo, setUpdateTodo } from "../feature/todo-feature/todoSlice"

function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    
    return(
        <>
            <div className="font-lg mt-5 mb-5 font-lg">Todos</div>

            <div className="w-full flex flex-col gap-3 items-center">
                {todos.map((todo) => (
                    <li key={todo.id} className="w-2/4 border font-md border-gray-400 bg-gray-500 flex flex-row items-center justify-between gap-5 p-3">
                        {todo.text}

                        <div className="flex gap-3">
                            <button className="py-2 px-5 bg-black border border-gray-400 cursor-pointer text-white hover:bg-gray-400 hover:text-black hover:font-bold" type="submit" onClick={() => dispatch(setUpdateTodo(todo))}>Edit</button>

                            <button className="py-2 px-5 bg-black border border-gray-400 cursor-pointer text-white hover:bg-gray-400 hover:text-black hover:font-bold" onClick={() => dispatch(removeTodo(todo.id))}>X</button>
                        </div>
                    </li>
                ))}
            </div>

        </>
    )
}

export default Todos