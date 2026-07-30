import TaskCard from "../../features/tasks/components/TaskCard/TaskCard";

import "../../styles/kanbanColumn.css";
import { memo } from "react";
function KanbanColumn({
  title,
  tasks,
  loading,
  onTaskClick,
  onTaskMove,
}) {
  return (
    <section className="task-column">
      <div className="task-column__header">
        <h2>{title}</h2>

        <span className="task-count">
          {tasks.length}
        </span>
      </div>

      <div className="task-column__content">

        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No Tasks</h3>
            <p>No tasks available.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              loading={loading}
              onClick={() => onTaskClick(task)}
              onMove={(status) =>
                onTaskMove(task, status)
              }
            />
          ))
        )}

      </div>
    </section>
  );
}

export default memo(KanbanColumn);