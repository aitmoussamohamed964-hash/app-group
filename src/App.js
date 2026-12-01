import React, { useState } from "react";
import TaskForm from "./component/Formulaire";
function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  return (
    <div>
      <TaskForm onAddTask={addTask} />

      <h2>Liste des tâches</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;