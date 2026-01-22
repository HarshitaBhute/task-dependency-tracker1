import Graph from "./Graph";
import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [dependencies, setDependencies] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");

  const [selectedTask, setSelectedTask] = useState("");
  const [dependsOn, setDependsOn] = useState("");
  const [depMessage, setDepMessage] = useState("");
  const [depError, setDepError] = useState("");

  const API_URL = "http://127.0.0.1:8000/api/tasks/";
  const DEP_API = "http://127.0.0.1:8000/api/task-dependencies/";

  const fetchTasks = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setTasks);
  };

  const fetchDependencies = () => {
    fetch(DEP_API)
      .then((res) => res.json())
      .then(setDependencies);
  };

  useEffect(() => {
    fetchTasks();
    fetchDependencies();
  }, []);

  const addTask = () => {
    if (!title.trim()) return;

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, status }),
    }).then(() => {
      setTitle("");
      setDescription("");
      setStatus("pending");
      fetchTasks();
    });
  };

  const addDependency = () => {
    setDepMessage("");
    setDepError("");

    if (!selectedTask || !dependsOn) {
      setDepError("Please select both tasks");
      return;
    }

    fetch(DEP_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        task: selectedTask,
        depends_on: dependsOn,
      }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw data;
        setDepMessage("Dependency added successfully");
        setSelectedTask("");
        setDependsOn("");
        fetchDependencies();
      })
      .catch((err) => setDepError(err.error || "Error"));
  };

  return (
    <div className="app-container">
      <h1>Task Dependency Tracker</h1>

      {/* ADD TASK */}
      <div className="card">
        <h2>Add Task</h2>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="blocked">Blocked</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* TASK LIST */}
      <div className="card">
        <h2>Tasks</h2>
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <strong>{task.title}</strong> — {task.status}
            </li>
          ))}
        </ul>
      </div>

      {/* ADD DEPENDENCY */}
      <div className="card">
        <h2>Add Dependency</h2>

        <select
          value={selectedTask}
          onChange={(e) => setSelectedTask(e.target.value)}
        >
          <option value="">Select Task</option>
          {tasks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>

        <select
          value={dependsOn}
          onChange={(e) => setDependsOn(e.target.value)}
        >
          <option value="">Depends On</option>
          {tasks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>

        <button onClick={addDependency}>Add Dependency</button>

        {depMessage && <p style={{ color: "#22c55e" }}>{depMessage}</p>}
        {depError && <p style={{ color: "#ef4444" }}>{depError}</p>}
      </div>

      {/* GRAPH */}
      <div className="card graph-card">
        <h2>Dependency Graph</h2>
        <p className="graph-hint">
          Scroll to zoom • Drag nodes • Click to highlight
        </p>
        <Graph tasks={tasks} dependencies={dependencies} />
      </div>
    </div>
  );
}

export default App;
