import './App.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import EditTask from './EditTask';
import { useEffect, useState } from 'react';
import AddTask from './AddTask';
import TaskManager from './TaskManager';
import Search from './Search';

function App() {
  const [Tasks,setTasks] = useState([])
  useEffect(()=>{
    const fetches = async() =>{
       const response = await fetch("http://localhost:3500/tasks")
       const res = await response.json();
       setTasks(res);}
    fetches();
  },[]);

  const addtask = async (tsk) =>
    {
        try
        {
            const response = await fetch("http://localhost:3500/newtsk",
                {method:"POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(tsk)}
            );
            const data = await response.json();
            setTasks([...Tasks,data]);
        }
        catch(error)
        {
            console.log(error);
        }
    };

  const updatetask = async (Tasks) =>
    {
        try
        {
            const response = await fetch(`http://localhost:3500/updatetask/${Tasks._id}`,
                {method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(Tasks)}
            );
         
            const data = await response.json();
           setTasks((prevTasks) => prevTasks.map((task) => String(task._id) === String(data._id) ? data : task
           
    )
);
window.location.reload();
        }
        catch(error)
        {
            console.log(error);
        }
    };
   
const updateTaskStatus = async (_id, status) => {
    try {
        const response = await fetch(`http://localhost:3500/updatetask/${_id}`,
            {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({status: status})
            }
        );

        if (!response.ok) {
            throw new Error("Status update failed");
        }

        const data = await response.json();
        setTasks((prevTasks) =>prevTasks.map((task) =>String(task._id) === String(data._id) ? data : task));
        window.location.reload();
    }
    catch (error) {
        console.log(error);
    }
};

    const deleteTask = async (_id) => {
    try {
        const response = await fetch(
            `http://localhost:3500/deletetask/${_id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        const newTasks = Tasks.filter(
            (task) => task._id !== _id
        );

        setTasks(newTasks);

        alert("Task Deleted Successfully!");

    }
    catch (error) {
        console.log(error);
    }
};
 

  return (
    <div className="App">
      <BrowserRouter>
          <h1>TODO LIST</h1>
          <div className='nav'>
            <Link to="/" className='main'>Home</Link>
          <Link to="/AddTask" className='addtsk'>Add Task</Link>
          <Link to="/TaskManager" className='tskmgr'>Task Manager</Link>
          <Link to="/EditTask" className='edittsk'>Edit Task</Link>
          <Link to="/Search" className='search'>Search</Link>
          </div>
          <Routes> 
            <Route path="/" element={<Home Tasks={Tasks}/>}/>
            <Route path="/AddTask" element={<AddTask addtask={addtask}/>}/>
            <Route path="/TaskManager" element={<TaskManager Tasks={Tasks} updateTaskStatus={updateTaskStatus}/>}/>
            <Route path="/EditTask" element={<EditTask Tasks={Tasks} updatedTask={updatetask} deleteTask={deleteTask}/>}/>
            <Route path="/Search" element={<Search Tasks={Tasks}/>}/>
          </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
