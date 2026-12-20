import React, { useState } from 'react';
const AddTask = ({ addtask }) => {
    const [title, settitle] = useState("");
    const [description, setdescription] = useState("");
    const [priority, setpriority] = useState("");
    const [status, setstatus] = useState("");
    const [dueDate, setdueDate] = useState("");
    function handlesubmit(e) {
        e.preventDefault();
        const newtsk = {
            title: title,
            description: description,
            priority: priority,
            status: status,
            dueDate: dueDate
        };
        addtask(newtsk);
        alert("task insertion successful");
        settitle("");
        setdescription("");
        setpriority("");
        setstatus("");
        setdueDate("");
    }
    return (
        <div>  
            <h2>Add Tasks</h2>
            <form onSubmit={handlesubmit} className='addstu'>
                <input type="text" placeholder="Enter Task Title" value={title} onChange={(e) => settitle(e.target.value)} required/>
                <input type="text" placeholder="Enter Description" value={description} onChange={(e) => setdescription(e.target.value)}/>
                <select value={priority} onChange={(e) => setpriority(e.target.value)}>
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                </select>
                <select value={status} onChange={(e) => setstatus(e.target.value)}>
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Not Completed">Not Completed</option>
                </select>
                <input type="date" value={dueDate} onChange={(e) => setdueDate(e.target.value)}/>
                <button type="submit">Add Task</button>
            </form>
        </div>
    );
};
export default AddTask;