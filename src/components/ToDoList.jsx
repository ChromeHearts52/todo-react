import ToDoItem from "./ToDoItem"

const ToDoList = (props) => {
  const {
    tasks = [],
    filteredTasks,
    onDeleteTaskButtonClick,
    onTaskCompleteChange,
    firstIncompleteTaskRef,
    firsrIncompleteTaskId,
  } = props

  const hasTasks = tasks.length > 0

  if (!hasTasks){
      return (
          <div className="todo__empty-message"></div>
      )
    }

  return (
      <ul className="todo__list">
        {(filteredTasks ?? tasks).map((task) => (
          <ToDoItem 
          className='todo__item'
          ref = {task.id === firsrIncompleteTaskId ? firstIncompleteTaskRef : null}
          key = {task.id}
          onDeleteTaskButtonClick = {onDeleteTaskButtonClick}
          onTaskCompleteChange = {onTaskCompleteChange}
          {...task}
          />
        ))}
      </ul>
  )
}

export default ToDoList


