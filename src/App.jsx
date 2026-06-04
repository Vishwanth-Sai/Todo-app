import { useState, useEffect } from 'react'
import './App.css'
function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState("")
  const [view, setView] = useState("home")
  const [completedTasks, setCompletedTasks] = useState([])
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks")
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks))
    }
  }, [])

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks))
    } else if (tasks.length === 0 && localStorage.getItem("tasks")) {
      localStorage.setItem("tasks", JSON.stringify([]))
    }
  }, [tasks])

  const displayError = (message) => {
    setError(message)
    setTimeout(() => {
      setError("")
    }, 3000)
  }
  const HandleChange = (e) => {
    console.log("Current input text:", e.target.value);
    setTask(e.target.value)
  }
  const HandleEdit = (index) => {
    HandleChange({ target: { value: tasks[index].task } })
    HandleDelete(index)
    document.querySelector('input[type="text"]').focus()
  }

  const HandleDelete = (index) => {
    const newTasks = [...tasks]
    newTasks.splice(index, 1)
    setTasks(newTasks)
  }
  const HandleAddTask = () => {
    if (task.trim() === "") {
      displayError("Type something to add a task")
      return
    }
    setTasks([...tasks, { task, completed: false }])
    setTask("")
  }
  const HandleComplete = (index) => {
    const newcompletedTasks = [...completedTasks]
    newcompletedTasks.push(tasks[index])
    setCompletedTasks(newcompletedTasks)
    HandleDelete(index)
  }
  const HandleClearFinished = () => {
    setCompletedTasks([])
  }
  return (
    <>
      <nav className='flex items-center justify-between p-2 bg-gray-100 shadow-md'>
        <span className='text-2xl font-bold text-gray-800'>iTask</span>
        <ul className='mx-5 flex gap-4 justify-end p-4 bg-gray-100'>
          <li onClick={() => setView("home")} className='cursor-pointer list-none text-lg font-semibold text-gray-700 hover:text-blue-500'>
            Home
          </li>
          <li onClick={() => setView("finished")} className='cursor-pointer list-none text-lg font-semibold text-gray-700 hover:text-blue-500'>
            Finished Tasks
          </li>

        </ul>
      </nav>

      {view === "home" && (
        <>
          <p className='text-center text-2xl font-bold mt-4 text-gray-804'>Welcome to iTask - Your Personal Task Manager</p>

          <div className="container mx-auto p-4 max-w-md flex gap-4">
            <input onChange={HandleChange} value={task} type="text" placeholder="Add a new task" className="w-full p-2 border border-gray-300 rounded-md mb-4" />
            <button onClick={HandleAddTask} className="w-24 h-10 p-2 bg-blue-500 text-[12px] text-white rounded-md hover:bg-blue-600  border-none">
              Add Task
            </button>
          </div>
          {tasks.length === 0 && <p className="text-gray-500 text-center">No tasks added yet. Start by adding a new task above!</p>}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {tasks.map((item, index) => (
            <div className="todo flex items-center justify-between p-4 bg-white shadow-md rounded-md max-w-md mx-auto mt-4" key={index}>
              <input onChange={() => HandleComplete(index)}
                checked={item.completed} type="checkbox" className="form-checkbox h-5 w-5 text-blue-500 rounded-md border-gray-300 focus:ring-blue-500" />
              <span className={`${item.completed ? "line-through" : ""} ml-2 text-gray-700`}>{item.task}</span>
              <div className="buttons flex gap-2">
                <button onClick={() => HandleEdit(index)} className="edit bg-green-500 text-white px-2 py-1 rounded-md hover:bg-green-600">
                  Edit
                </button>
                <button onClick={() => HandleDelete(index)} className="delete bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </>
      )}
      {view === "finished" && (<>

        <p className='text-center text-2xl font-bold mt-4 text-gray-804'>Finished Tasks</p>
        {completedTasks.length > 0 && (
          <div className="text-center mt-2 mb-4">
            <button
              onClick={HandleClearFinished}
              className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-sm transition-colors border-none"
            >
              Clear All Finished
            </button>
          </div>
        )}
        {completedTasks.length === 0 && <p className="text-gray-500 text-center">No finished tasks yet. Complete some tasks to see them here!</p>}
        <div className="container mx-auto p-4 max-w-md flex flex-col-reverse gap-4">
          {completedTasks.map((item, index) => (
            <div className="todo flex items-center justify-between p-4 bg-white shadow-md rounded-md max-w-md mx-auto mt-4" key={index}>
              <span className="ml-2 text-gray-700">{item.task}</span>
            </div>
          ))}
        </div>
      </>
      )}
    </>
  )
}

export default App
