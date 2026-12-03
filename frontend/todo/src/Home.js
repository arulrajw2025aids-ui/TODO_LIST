
import React from 'react';

const Home = ({ Tasks }) => {
  return (
    <div className="home-container">
      <h2>Tasks</h2>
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
              {Tasks.map((Tsk) => (
                  <tr key={Tsk._id}>
                  <td>{Tsk.title}</td>
                  <td>{Tsk.description}</td>
                  <td>{Tsk.priority}</td>
                  <td>{Tsk.status}</td>
                  <td>{Tsk.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
};

export default Home;
