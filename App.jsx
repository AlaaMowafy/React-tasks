import { useState } from 'react';
import './style.css';

function App() {
  const [form, setForm] = useState({
    title: "",
    priority: "Normal",
    isUrgent: false
  });

  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editingId !== null) {
      setTasks(tasks.map(task => task.id === editingId ? { ...task, ...form } : task));
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        ...form,
        completed: false
      };
      setTasks([...tasks, newTask]);
    }

    setForm({
      title: "",
      priority: "Normal",
      isUrgent: false
    });
  }

  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function handleEdit(task) {
    setForm({
      title: task.title,
      priority: task.priority,
      isUrgent: task.isUrgent
    });
    setEditingId(task.id);
  }

  function handleToggleComplete(id) {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  function handleAddDemoTasks() {
    const demoTasks = [
      { id: Date.now() + 1, title: "Learn React Hooks", priority: "High", isUrgent: true, completed: false },
      { id: Date.now() + 2, title: "Practice CSS Grid", priority: "Normal", isUrgent: false, completed: true },
      { id: Date.now() + 3, title: "Submit Assignment", priority: "Low", isUrgent: false, completed: false }
    ];

    setTasks(prevTasks => [...prevTasks, ...demoTasks]);
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="container">
      <h1>Mini Task Manager</h1>

      <button type="button" className="demo-btn" onClick={handleAddDemoTasks}>
        Add 3 Test Tasks
      </button>

      <form onSubmit={handleSubmit} className="task-form">
        <input 
          type="text" 
          name="title" 
          placeholder="Task Title..." 
          value={form.title} 
          onChange={handleChange} 
        />

        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="Low">Low Priority</option>
          <option value="Normal">Normal Priority</option>
          <option value="High">High Priority</option>
        </select>

        <label className="checkbox-label">
          <input 
            type="checkbox" 
            name="isUrgent" 
            checked={form.isUrgent} 
            onChange={handleChange} 
          />
          Urgent
        </label>

        <button type="submit" className="add-btn">
          {editingId !== null ? "Update Task" : "Add Task"}
        </button>
      </form>

      <div className="counter-badge">
        Completed: {completedCount} of {totalCount}
      </div>

      <div className="filters">
        <label>
          <input 
            type="radio" 
            name="filter" 
            checked={filter === "all"} 
            onChange={() => setFilter("all")} 
          /> All
        </label>
        <label>
          <input 
            type="radio" 
            name="filter" 
            checked={filter === "completed"} 
            onChange={() => setFilter("completed")} 
          /> Completed
        </label>
        <label>
          <input 
            type="radio" 
            name="filter" 
            checked={filter === "active"} 
            onChange={() => setFilter("active")} 
          /> Active
        </label>
      </div>

      <h2>Tasks List</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Status</th>
              <th>Title</th>
              <th>Priority</th>
              <th>Urgent</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={6} className="no-tasks">مفيش مهام</td>
              </tr>
            ) : (
              filteredTasks.map((task, index) => (
                <tr key={task.id} className={task.completed ? "completed-row" : ""}>
                  <td>{index + 1}</td>
                  <td>
                    <input 
                      type="checkbox" 
                      checked={task.completed} 
                      onChange={() => handleToggleComplete(task.id)} 
                    />
                  </td>
                  <td className={task.completed ? "strike" : ""}>{task.title}</td>
                  <td>{task.priority}</td>
                  <td>{task.isUrgent ? "Yes" : "No"}</td>
                  <td>
                    <button type="button" className="edit-btn" onClick={() => handleEdit(task)}>Edit</button>
                    <button type="button" className="delete-btn" onClick={() => handleDelete(task.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;