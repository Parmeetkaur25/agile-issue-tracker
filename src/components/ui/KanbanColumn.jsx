import TaskCard from "../cards/Taskcard";

import "../../styles/kanbanColumn.css";

function KanbanColumn({ title, tasks }) {
  return (
    <section className="kanban-column">
      <div className="column-header">
        <h2>
          {title} ({tasks.length})
        </h2>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <p className="empty-state">
            No tasks available
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default KanbanColumn;