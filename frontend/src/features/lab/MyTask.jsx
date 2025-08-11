import React, { useState } from "react";

const initialTasks = [
  { id: 1, task: "Upload blood test report for Patient A", status: "Pending" },
  { id: 2, task: "Verify urine test results for Patient B", status: "In Progress" },
  { id: 3, task: "Prepare report summary for Patient C", status: "Completed" },
];

const MyTasks = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskStatus, setNewTaskStatus] = useState("Pending");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask = {
      id: tasks.length + 1, // simple id generator
      task: newTaskText.trim(),
      status: newTaskStatus,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText("");
    setNewTaskStatus("Pending");
  };

  return (
    <div>
      <h2>My Tasks</h2>

      <form onSubmit={handleAddTask} className="mb-4 d-flex gap-2 flex-wrap">
        <input
          type="text"
          className="form-control"
          placeholder="New task description"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          required
          style={{ minWidth: "250px" }}
        />

        <select
          className="form-select"
          value={newTaskStatus}
          onChange={(e) => setNewTaskStatus(e.target.value)}
          required
          style={{ maxWidth: "150px" }}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </form>

      <ul className="list-group">
        {tasks.map(({ id, task, status }) => (
          <li
            key={id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {task}
            <span
              className={`badge ${
                status === "Pending"
                  ? "bg-warning text-dark"
                  : status === "In Progress"
                  ? "bg-info text-dark"
                  : "bg-success"
              } rounded-pill`}
            >
              {status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyTasks;
