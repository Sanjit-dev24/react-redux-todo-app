import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo, updateTodo, clearEditTodo } from "../feature/todo-feature/todoSlice"

function AppTodo(){

    const [input, setInput] = useState('')
    const dispatch = useDispatch()
    const editTodo = useSelector(state => state.editingTodo)

    useEffect(() => {
        // console.log(editTodo)
        if(editTodo){
            setInput(editTodo?.text)
        }
    }, [editTodo])

    const addTodoHandler = (event) => {
        event.preventDefault()
        if(editTodo){
                dispatch(updateTodo({id: editTodo.id, text: input}))
                dispatch(clearEditTodo())
        } else {
            dispatch(addTodo(input))
            setInput('')
        }

        setInput('')
    }

    return (
        <>
            <form action="" onSubmit={addTodoHandler}>
                <div className="width-full mb-5 flex flex-row items-center justify-center gap-5">
                    <input className="border border-gray-300 h-[25px] w-1/4 p-5" type="text" placeholder="Enter todo..." name="todo" id="todo" value={input} onChange={(event) => setInput(event.target.value)} />

                    <button className="bg-gray-600 px-5 py-2 text-white cursor-pointer hover:bg-white hover:text-gray-600 border border-gray-400 hover:text-bold " type="submit">{editTodo ? 'Edit Todo' : 'Add TODO'}</button>
                </div>
            </form>
        </>
    )
}

export default AppTodo