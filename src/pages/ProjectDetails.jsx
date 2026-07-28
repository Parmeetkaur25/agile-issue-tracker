import { useState } from "react";
import { Link, useParams } from "react-router";

import { useTasks } from "../hooks/usetasks";

import TaskColumn from "../features/tasks/components/TaskColumn/TaskColumn";
import TaskModal from "../features/tasks/components/TaskModal/TaskModal";
import "../styles/projectDetails.css";

function ProjectDetails() {
  const { projectId } = useParams();

  const [selectedTask, setSelectedTask] = useState(null);

  const { data: tasks = [], isLoading, isError, error } = useTasks(projectId);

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

  const groupedTasks = tasks.reduce(
    (groups, task) => {
      groups[task.status].push(task);
      return groups;
    },
    {
      todo: [],
      active: [],
      blocker: [],
      done: [],
    },
  );

  const columns = [
    {
      title: "Todo",
      tasks: groupedTasks.todo,
    },
    {
      title: "Active",
      tasks: groupedTasks.active,
    },
    {
      title: "Blocker",
      tasks: groupedTasks.blocker,
    },
    {
      title: "Done",
      tasks: groupedTasks.done,
    },
  ];

  function handleTaskClick(task) {
    setSelectedTask(task);
  }

  return (
    <section className="project-page">
      <header className="project-header">
        <div>
          <h1>Project {projectId}</h1>
          <p>Kanban Board</p>
        </div>

        <div className="project-actions">
          <Link to="/tasks/new" className="create-task-btn">
            + New Task
          </Link>

          <Link to="/" className="back-btn">
            ← Back
          </Link>
        </div>
      </header>

      <div className="kanban-board">
        {columns.map((column) => (
          <TaskColumn
            key={column.title}
            title={column.title}
            tasks={column.tasks}
            onTaskClick={handleTaskClick}
          />
        ))}
      </div>

      <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
    </section>
  );
}

export default ProjectDetails;
