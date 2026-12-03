
import React from 'react';

const TaskManager = ({ Tasks , updateTaskStatus }) => {

  return (
    <div className="home-container">
      <h2>Task Manager</h2>
      <div className="table-container">
        <table className="task-table">
          <thead>
            <tr>
              <th>TITLE</th>
              <th>DESCRIPTION</th>
              <th>PRIORITY</th>
              <th>STATUS</th>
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
                <td>{task.status}</td>
                <td>{task.dueDate}</td>
                <td>
                  <button onClick={() => updateTaskStatus(task._id, "Pending")}>Pending</button>
                  <button onClick={() => updateTaskStatus(task._id, "Completed")}>Completed</button>
                  <button onClick={() => updateTaskStatus(task._id, "Not Completed")}>Not Completed</button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default TaskManager;
