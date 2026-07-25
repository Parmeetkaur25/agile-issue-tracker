import { Link, useParams } from "react-router";

import { useTasks } from "../hooks/usetasks";

import KanbanColumn from "../components/ui/KanbanColumn";

import "../styles/projectDetails.css";

function ProjectDetails() {
  const { projectId } = useParams();

  const {
    data: tasks = [],
    isLoading,
    isError,
    error,
  } = useTasks(projectId);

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

  return (
    <section className="project-page">
      <header className="project-header">
        <div>
          <h1>Project {projectId}</h1>

          <p>Kanban Board</p>
        </div>

        <Link
          to="/"
          className="back-btn"
        >
          ← Back
        </Link>
      </header>

      <div className="kanban-board">
        <KanbanColumn
          title="Todo"
          tasks={todoTasks}
        />

        <KanbanColumn
          title="Active"
          tasks={activeTasks}
        />

        <KanbanColumn
          title="Blocker"
          tasks={blockerTasks}
        />

        <KanbanColumn
          title="Done"
          tasks={doneTasks}
        />
      </div>
    </section>
  );
}

export default ProjectDetails;