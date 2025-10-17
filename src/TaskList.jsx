import React from "react";

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty">No tasks yet...</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index} className={task.done ? "done" : ""}>
          <span className="dot"></span>
          <span className="task-title">{task.title}</span>
          <div className="task-buttons">
            <button className="done-btn" onClick={() => onToggle(index)}>
              {task.done ? "Undo" : "Done"}
            </button>
            <button className="delete-btn" onClick={() => onDelete(index)}>
              ×
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
