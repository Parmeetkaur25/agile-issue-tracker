import { useState } from "react";
import { Link, useParams } from "react-router";

import { useTasks } from "../hooks/useTasks";
import { useUpdateTask } from "../hooks/useUpdateTask";

import KanbanColumn from "../components/ui/KanbanColumn";
import TaskModal from "../features/tasks/components/TaskModal/TaskModal";

import "../styles/projectDetails.css";

function ProjectDetails() {
  const { projectId } = useParams();

  const [selectedTask, setSelectedTask] = useState(null);

  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
  } = useTasks(projectId);

 const {
  mutate,
  isPending,
} = useUpdateTask();

  if (isLoading) {
    return <h2>Loading Tasks...</h2>;
  }

  if (isError) {
    return (
      <>
        <h2>Something went wrong.</h2>
        <p>{error.message}</p>
      </>
    );
  }

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  );

  const activeTasks = tasks.filter(
    (task) => task.status === "active"
  );

  const blockerTasks = tasks.filter(
    (task) => task.status === "blocker"
  );

  const doneTasks = tasks.filter(
    (task) => task.status === "done"
  );

  function handleTaskMove(task, status) {
   mutate({
  taskId: task.id,
  projectId,
  status,
});
  }

  return (
    <section className="project-page">
      <header className="project-header">
        <div>
          <h1>Project {projectId}</h1>
          <p>Kanban Board</p>
        </div>

        <div className="project-actions">
          <Link
            to={`/project/${projectId}/new-task`}
            className="create-task-btn"
          >
            + New Task
          </Link>

          <Link
            to="/"
            className="back-btn"
          >
            ← Back
          </Link>
        </div>
      </header>

      <div className="kanban-board">
        <KanbanColumn
          title="Todo"
          tasks={todoTasks}
          loading = {isPending}
          onTaskClick={setSelectedTask}
          onTaskMove={handleTaskMove}
        />

        <KanbanColumn
          title="Active"
          tasks={activeTasks}
          loading = {isPending}
          onTaskClick={setSelectedTask}
          onTaskMove={handleTaskMove}
        />

        <KanbanColumn
          title="Blocker"
          tasks={blockerTasks}
          loading = {isPending}
          onTaskClick={setSelectedTask}
          onTaskMove={handleTaskMove}
        />

        <KanbanColumn
          title="Done"
          tasks={doneTasks}
          loading = {isPending}
          onTaskClick={setSelectedTask}
          onTaskMove={handleTaskMove}
        />
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </section>
  );
}

export default ProjectDetails;