import { useState, useCallback, useMemo } from "react";
import { Link, useParams } from "react-router";

import { useTasks } from "../hooks/useTasks";
import { useUpdateTask } from "../hooks/useUpdateTask";

import KanbanColumn from "../components/ui/KanbanColumn";
import TaskModal from "../features/tasks/components/TaskModal/TaskModal";

import "../styles/projectDetails.css";

function ProjectDetails() {
  const { projectId } = useParams();

  const [selectedTask, setSelectedTask] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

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

  // Move Task
  const handleTaskMove = useCallback(
    (task, status) => {
      setErrorMessage("");

      mutate(
        {
          taskId: task.id,
          projectId,
          status,
        },
        {
          onError: () => {
            setErrorMessage(
              "Failed to update task. Please try again."
            );
          },
        }
      );
    },
    [mutate, projectId]
  );

  // Open Task Modal
  const handleTaskClick = useCallback((task) => {
    setSelectedTask(task);
  }, []);

  // Close Task Modal
  const handleCloseModal = useCallback(() => {
    setSelectedTask(null);
  }, []);

  // Memoized filtered task lists
  const {
    todoTasks,
    activeTasks,
    blockerTasks,
    doneTasks,
  } = useMemo(() => {
    return {
      todoTasks: tasks.filter(
        (task) => task.status === "todo"
      ),

      activeTasks: tasks.filter(
        (task) => task.status === "active"
      ),

      blockerTasks: tasks.filter(
        (task) => task.status === "blocker"
      ),

      doneTasks: tasks.filter(
        (task) => task.status === "done"
      ),
    };
  }, [tasks]);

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

      {errorMessage && (
        <div className="error-banner">
          {errorMessage}
        </div>
      )}

      <div className="kanban-board">
        <KanbanColumn
          title="Todo"
          tasks={todoTasks}
          loading={isPending}
          onTaskClick={handleTaskClick}
          onTaskMove={handleTaskMove}
        />

        <KanbanColumn
          title="Active"
          tasks={activeTasks}
          loading={isPending}
          onTaskClick={handleTaskClick}
          onTaskMove={handleTaskMove}
        />

        <KanbanColumn
          title="Blocker"
          tasks={blockerTasks}
          loading={isPending}
          onTaskClick={handleTaskClick}
          onTaskMove={handleTaskMove}
        />

        <KanbanColumn
          title="Done"
          tasks={doneTasks}
          loading={isPending}
          onTaskClick={handleTaskClick}
          onTaskMove={handleTaskMove}
        />
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}

export default ProjectDetails;