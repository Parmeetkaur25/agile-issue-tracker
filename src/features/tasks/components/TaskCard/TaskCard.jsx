import "../TaskCard/Taskcard.css";
import { memo } from "react";
function TaskCard({
  task,
  onClick,
  loading,
  onMove,
}) {

  const nextStatusMap = {
    todo: "active",
    active: "done",
    blocker: "active",
    done: null,
  };

  const nextStatus = nextStatusMap[task.status];

  return (
    <article
      className="task-card"
      onClick={onClick}
    >
      <div className="task-card__header">

        <h3>{task.title}</h3>

        <span
          className={`priority-badge ${task.priority.toLowerCase()}`}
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

        <span
          className={`status-badge ${task.status}`}
        >
          {task.status}
        </span>

      </div>

      <div className="task-card__footer">

        <div className="assignee">

          <div className="avatar">
            {task.assignee?.charAt(0).toUpperCase()}
          </div>

          <span>{task.assignee}</span>

        </div>

        <span className="date">
          {task.createdAt}
        </span>

      </div>

      {nextStatus && (
        <button disabled={loading}
          className="move-btn"
          onClick={(e) => {
            e.stopPropagation();

            onMove(nextStatus);
          }}
        >
          {loading
? "Updating..."
: `Move to ${nextStatus}`}
        </button>
      )}

    </article>
  );
}

export default memo(TaskCard);