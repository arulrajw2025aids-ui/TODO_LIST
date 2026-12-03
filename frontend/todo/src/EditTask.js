import React, { useState } from 'react';
const EditTask = ({ Tasks = [], updatedTask, deleteTask }) => {
    const [editId, setEditId] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("");
    const [status, setStatus] = useState("");
    const [dueDate, setDueDate] = useState("");
    function handleEdit(task) {
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setPriority(task.priority);
        setStatus(task.status);
        setDueDate(task.dueDate);
    }
    function handleUpdate(e) {
        e.preventDefault();
        const updatedTaskData = {
            _id: editId,
            title,
            description,
            priority,
            status,
            dueDate
        };
        updatedTask(updatedTaskData);
        alert("Task Updated Successfully!");
        setEditId(null);
        setTitle("");
        setDescription("");
        setPriority("");
        setDueDate("");
    }

    function handleDelete(_id) {
        if (window.confirm("Are you sure you want to delete this task?")) {
            deleteTask(_id);
        }
    }

    function handleCancel() {
        setEditId(null);

    }

    return (
        <div className="edtsk">
            <h2>Task Management</h2>
            <div className="table-container">
                <table className="task-table">
                    <thead>
                        <tr>
                            <th>TITLE</th>
                            <th>DESCRIPTION</th>
                            <th>PRIORITY</th>
                            <th>DUE DATE</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Tasks.map((task) => (
                            <tr key={task._id}>
                                <td>{task.title}</td>
                                <td>{task.description}</td>
                                <td>{task.priority}</td>
                                <td>{task.dueDate}</td>
                                <td>
                                    <button onClick={() => handleEdit(task)}>Edit</button>
                                    <button onClick={() => handleDelete(task._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {editId !== null && (
                <div className="edit-form">
                    <h2>EDIT TASK</h2>
                    <form onSubmit={handleUpdate}>
                        <input type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)}required/><br /><br />
                        <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required/>
                        <br /><br />
                        <select value={priority} onChange={(e) => setPriority(e.target.value)} required>
                            <option value="">Select Priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <br /><br />
                        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required/>
                        <br /><br />
                        <button type="submit">Update Task</button>
                        <button type="button" onClick={handleCancel}>Cancel</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default EditTask;
