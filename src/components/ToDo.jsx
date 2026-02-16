import { useState, useEffect} from "react"
import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import ToDoInfo from "./ToDoInfo"
import ToDoList from "./ToDoList"


const ToDo = () => {
  // const [tasks, setTasks] = useState([
  //   {id: 'task-1', title: 'Научится программировать', isDone: true},
  //   {id: 'task-2', title: 'Выучить английский', isDone: false},
  //   {id: 'task-3', title: 'Научится играть в бильярд', isDone: true},
  //   {id: 'task-4', title: 'Купить продукты', isDone: true},
  // ])
  const [tasks, setTasks] = useState( () => {
    const savedTasks = localStorage.getItem('tasks')

    if(savedTasks){
      return JSON.parse(savedTasks)
    }

    return [
      {id: 'task-1', title: 'Научится программировать', isDone: true},
      {id: 'task-2', title: 'Выучить английский', isDone: false},
      {id: 'task-3', title: 'Научится играть в бильярд', isDone: true},
      {id: 'task-4', title: 'Купить продукты', isDone: true},
    ]
})

  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [searchQuery, setSearchQuery] = useState('')


  const DeleteAllTasks = () => {
    const isConfirmed = confirm('Are you sure you want to delete all?')
    if (isConfirmed){
      setTasks([])
    }
    
  }

  const DeleteTask = (taskId) => {
    setTasks(
      tasks.filter((task) => task.id !== taskId)
    )
  }  

  const toggleTaskComplete = (taskId, isDone) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId){
          return {...task, isDone}
        }

        return task
      })
    )
  }

  const addTask = () => {
    if (newTaskTitle.trim().length > 0) {
      const newTask = {
        id: crypto?.randomUUID() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false
      }

      setTasks([...tasks, newTask])
      setNewTaskTitle('')
      setSearchQuery('')

    }
    
  }

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  },[tasks])

    const clearSearchQuery = searchQuery.trim().toLowerCase()
    const filteredTasks = clearSearchQuery.length > 0
    ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchQuery))
    : null

    return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm 
        addTask = {addTask}
        newTaskTitle = {newTaskTitle}
        setNewTaskTitle ={setNewTaskTitle}
      />    
      <SearchTaskForm 
        searchQuery = {searchQuery}
        setSearchQuery = {setSearchQuery}
      />
      <ToDoInfo
        total={tasks.length} 
        done = {tasks.filter(({isDone}) => isDone).length} 
        onDeleteAllButtonClick = {DeleteAllTasks}
      />
      <ToDoList 
        tasks = {tasks}
        filteredTasks = {filteredTasks}
        onDeleteTaskButtonClick = {DeleteTask}
        onTaskCompleteChange = {toggleTaskComplete}
      />


    </div>
    )
}

export default ToDo