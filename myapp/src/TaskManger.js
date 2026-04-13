import React, { useEffect, useState } from 'react'
import { FaCheck, FaPencilAlt, FaPlus, FaSearch, FaTrash } from 'react-icons/fa';
import { Toas, ToastContainer } from 'react-toastify';
import { CreateTask, DeleteTasksById, GetAllTasks, UpdateTasksById } from './api';
import { notify } from './utils';

function TaskManger() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [copyTasks, setCopyTasks] = useState([]);
  const [updateTask,setUpdateTask]=useState(null);
  

  const handleTask=()=>{
    if(updateTask && input){
      const obj={
        taskName:input,
        isDone:updateTask.isDone,
        _id:updateTask._id
      }
      handleUpdateItem(obj)
    }else if(updateTask=== null  && input){
        handleAddTask();
    }
    setInput("");
  }

  useEffect(()=>{
    if(updateTask){
      setInput(updateTask.taskName);
    }
  },[updateTask])

  const handleAddTask = async () => {
    const obj = {
      taskName: input,
      isDone: true
    }
    try {
      const { success, message } =
        await CreateTask(obj);
      if (success) {
        // show success toast
        notify(message, 'success')
      } else {
        //show error toast
        notify(message, 'error')
      }
      
      fetchAllTasks();
    } catch (err) {
      console.log(err)
      notify('Failed to create task', 'error')
    }
  }

  const fetchAllTasks = async () => {
    try {
      const { data } =
        await GetAllTasks();
      setTasks(data);
      setCopyTasks(data)
    } catch (err) {
      console.log(err)
      notify('Failed to get all tasks', 'error')
    }
  }
  useEffect(() => {
    fetchAllTasks();
  }, [])

  const handleDeleteTask = async (id) => {
    try {
      const { success, message } =
        await DeleteTasksById(id);
      if (success) {
        // show success toast
        notify(message, 'success')
      } else {
        //show error toast
        notify(message, 'error')
      }
      fetchAllTasks()
    } catch (err) {
      console.log(err)
      notify('Failed to create task', 'error')
    }
  }

  const handleCheckAndUnCheck = async (item) => {
    const { _id, isDone, taskName } = item;
    const obj = {
      taskName,
      isDone: !isDone
    }
    try {
      const { success, message } =
        await UpdateTasksById(_id,obj);
      if (success) {
        // show success toast
        notify(message, 'success')
      } else {
        //show error toast
        notify(message, 'error')
      }
      fetchAllTasks()
    } catch (err) {
      console.log(err)
      notify('Failed to create task', 'error')
    }
  }

  const handleUpdateItem=async(item)=>{
  const { _id, isDone, taskName } = item;
    const obj = {
      taskName,
      isDone: isDone
    }
    try {
      const { success, message } =
        await UpdateTasksById(_id,obj);
      if (success) {
        // show success toast
        notify(message, 'success')
      } else {
        //show error toast
        notify(message, 'error')
      }

      fetchAllTasks()
    } catch (err) {
      console.log(err)
      notify('Failed to create task', 'error')
    }
  }

  const handleSearch=(e)=>{
    const terms =e.target.value.toLowerCase();
    const oldtasks =[...copyTasks];
    const result =oldtasks.filter((item)=>item.taskName.toLowerCase().includes(terms));
    setTasks(result);
  }
  return (
    <div>
      <div className='d-flex flex-column align-items-center w-50 m-auto mt-5'>
        <h1 className='mb-4'>Task Manger App</h1>
        {/* input and serch box */}
        <div className='d-flex justify-content-between align-items-center mb-4 w-100'>
          <div className='input-group flex-grow-1 me-2'>
            <input type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className=' form-control me-1'
              placeholder='Add a new task' />
            <button onClick={ handleTask} className='btn btn-success btn-sm me-2' type='button' >
              <FaPlus className='m-2' />
            </button>
          </div>
          <div className='input-group flex-grow-1 '>
            <span className='input-group-text'>
              <FaSearch className=' m-1' />
            </span>
            <input onChange={handleSearch} type="text" className='form-control'
              placeholder='Seacrch tasks'
            />
          </div>
        </div>
        {/* list of items */}
        <div className='d-flex flex-column w-100'>
          {tasks.map((item, i) => {
            return (

              <div key={item._id} className='mb-2 p-2 border bg-light w-100 rounded-3 d-flex justify-content-between align-items-center'>
                <span className={item.isDone ? 'text-decoration-line-through' : ""}>{item.taskName}</span>
                <div>
                  <button type='button'
                    onClick={() => handleCheckAndUnCheck(item)}
                    className='btn btn-success btnbtn-sm me-2'>
                    <FaCheck className='' />
                  </button>
                  <button onClick={()=>setUpdateTask(item)} type='button' className='btn btn-primary btnbtn-sm me-2'>
                    <FaPencilAlt className='' />
                  </button>
                  <button onClick={() => handleDeleteTask(item._id)} type='button' className='btn btn-danger btnbtn-sm me-2'>
                    <FaTrash className='' />
                  </button>

                </div>
              </div>
            )
          })}

        </div>
        {/* tostify  */}
        <ToastContainer position='top-right' autoClose={1000} hideProgressBar={false} />
      </div>
    </div>
  )
}

export default TaskManger