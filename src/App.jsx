import React, { useContext } from "react";
import { ThemeContext, ThemeProvider } from "./ThemeContext";
import { useTasks } from "./useTasks";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import "./App.css";

function InnerApp() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { tasks, setTasks } = useTasks();

  const addTask = (title) => {
    setTasks([...tasks, { title, done: false }]);
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>📝 Personal Task Manager</h1>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </header>

      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}
