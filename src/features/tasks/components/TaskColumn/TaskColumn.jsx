import TaskCard from "../TaskCard/TaskCard";
import "./TaskColumn.css";

function TaskColumn({
  title,
  tasks,
  onTaskClick,
}) {
  return (
    <section className="task-column">

      <header className="task-column__header">

        <h2>{title}</h2>

        <span className="task-count">
          {tasks.length}
        </span>

      </header>

      <div className="task-column__content">

        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks available</h3>

            <p>
              Create a new task to get started.
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={onTaskClick}
            />
          ))
        )}

      </div>

    </section>
  );
}

export default TaskColumn;