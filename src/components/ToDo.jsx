import AddTaskForm from "./AddTaskForm"
import SearchTaskForm from "./SearchTaskForm"
import ToDoInfo from "./ToDoInfo"
import ToDoList from "./ToDoList"


const ToDo = () => {
  const tasks = [
    {id: 'task-1', title: 'Научится программировать', isDone: true},
    {id: 'task-2', title: 'Выучить английский', isDone: false},
    {id: 'task-3', title: 'Научится играть в бильярд', isDone: true},
    {id: 'task-4', title: 'Купить продукты', isDone: true},
  ]

  const DeleteAllTasks = () => {
    console.log('Удаляем все задачи');
    
  }

  const DeleteTask = (taskTitle) => {
    console.log(`Удаляем task: ${taskTitle}`);
  }  

  const toggleTaskComplete = (taskId, taskTitle, isDone) => {
    console.log(`Задача с taskId: ${taskId}, c title: ${taskTitle}, ${isDone ? 'выполнена' : 'не выполнена'}`);
  }

  const filterTasks = (query) => {
    console.log(`Поиск: ${query}`);
    
  }

  const addTask = () => {
    console.log('Задача добавлена');
    
  }
  
    return (
    <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm 
        addTask = {addTask}
      />    
      <SearchTaskForm 
        onSearchInput = {filterTasks}
      />
      <ToDoInfo
        total={tasks.length} 
        done = {tasks.filter(({isDone}) => isDone).length} 
        onDeleteAllButtonClick = {DeleteAllTasks}
      />
      <ToDoList 
        tasks = {tasks}
        onDeleteTaskButtonClick = {DeleteTask}
        onTaskCompleteChange = {toggleTaskComplete}
      />


    </div>
    )
}

export default ToDo