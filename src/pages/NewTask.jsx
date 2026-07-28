import { Link, useActionData } from "react-router";

import TaskForm from "../features/tasks/components/TaskForm/TaskForm";
import "../styles/newTask.css";

function NewTask() {
  const actionData = useActionData();

  const projects = [
    { id: 1, name: "Website Redesign" },
    { id: 2, name: "CRM Dashboard" },
    { id: 3, name: "Student Portal" },
    { id: 4, name: "E-Commerce App" },
    { id: 5, name: "HR Management" },
  ];

  return (
    <section className="new-task-page">
      <div className="page-header">
        <div>
          <h1>Create New Task</h1>
          <p>Create a task for your project.</p>
        </div>

        <Link to="/" className="back-btn">
          ← Back
        </Link>
      </div>

      {actionData?.message && (
        <div className="error-alert">
          {actionData.message}
        </div>
      )}

      <TaskForm
        projects={projects}
        submitLabel="Create Task"
      />
    </section>
  );
}

export default NewTask;