import { useEffect, useState } from 'react'
import './App.css'
import AppTodo from './components/addTodo'
import Todos from './components/Todos'
function App() {
  return (
    <>
      <AppTodo></AppTodo>
      <Todos></Todos>
    </>
  )
}

export default App
