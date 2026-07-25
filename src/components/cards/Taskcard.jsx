import "../../styles/taskCard.css";

function TaskCard({ task }) {
  return (
    <article className="task-card">
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <div className="task-meta">
        <span>{task.priority}</span>

        <span>{task.assignee}</span>
      </div>
    </article>
  );
}

export default TaskCard;