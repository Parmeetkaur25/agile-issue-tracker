import "./Taskcard.css";

function TaskCard({ task, onClick }) {
  const priorityClass = task.priority.toLowerCase();

  return (
    <article
      className="task-card"
      onClick={() => onClick?.(task)}
    >
      <div className="task-card__header">
        <h3>{task.title}</h3>

        <span
          className={`priority-badge priority-${priorityClass}`}
        >
          {task.priority}
        </span>
      </div>

      <p className="task-card__description">
        {task.description}
      </p>

      <div className="task-card__tags">
        <span className="tag">
          {task.category}
        </span>

        <span className="status">
          {task.status}
        </span>
      </div>

      <div className="task-card__footer">

        <div className="assignee">

          <div className="avatar">
            {task.assignee.charAt(0)}
          </div>

          <span>{task.assignee}</span>

        </div>

        <span className="date">
          {task.createdAt}
        </span>

      </div>
    </article>
  );
}

export default TaskCard;