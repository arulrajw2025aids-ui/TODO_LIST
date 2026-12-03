
import React, { useState } from 'react';

const Search = ({ Tasks = [] }) => {

  const [search, setSearch] = useState('');

  const filteredTasks = Tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    task.description.toLowerCase().includes(search.toLowerCase()) ||
    task.status.toLowerCase().includes(search.toLowerCase()) ||
    task.dueDate.toString().toLowerCase().includes(search.toLowerCase()) ||
    task.priority.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      <h2>Search Tasks</h2>
      <hr />
      <br />
      <input type="text" placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)}/>
      <br />
      <br />
      <div className="table-container">
        <table className="task-table">
          <thead>
            <tr>
              <th>TITLE</th>
              <th>DESCRIPTION</th>
              <th>PRIORITY</th>
              <th>STATUS</th>
              <th>DUE DATE</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task._id || task.id}>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>{task.priority}</td>
                <td>{task.status}</td>
                <td>{task.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Search;
