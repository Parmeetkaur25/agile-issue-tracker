import { Form } from "react-router";

import "./TaskForm.css";

function TaskForm({
  initialValues = {},
  projects = [],
  submitLabel = "Create Task",
}) {
  return (
    <Form method="post" className="task-form">
      <div className="form-group">
        <label htmlFor="title">Title</label>

        <input
          id="title"
          name="title"
          type="text"
          defaultValue={initialValues.title ?? ""}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>

        <textarea
          id="description"
          name="description"
          rows="4"
          defaultValue={initialValues.description ?? ""}
        />
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>

          <select
            id="priority"
            name="priority"
            defaultValue={initialValues.priority ?? "Medium"}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>

          <select
            id="status"
            name="status"
            defaultValue={initialValues.status ?? "todo"}
            required
          >
            <option value="todo">Todo</option>
            <option value="active">Active</option>
            <option value="blocker">Blocker</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="category">Category</label>

          <input
            id="category"
            name="category"
            type="text"
            defaultValue={initialValues.category ?? ""}
          />
        </div>

        <div className="form-group">
          <label htmlFor="assignee">Assignee</label>

          <input
            id="assignee"
            name="assignee"
            type="text"
            defaultValue={initialValues.assignee ?? ""}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="projectId">Project</label>

        <select
          id="projectId"
          name="projectId"
          defaultValue={initialValues.projectId ?? ""}
          required
        >
          <option value="">Select Project</option>

          {projects.map((project) => (
            <option
              key={project.id}
              value={project.id}
            >
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="submit-btn">
        {submitLabel}
      </button>
    </Form>
  );
}

export default TaskForm;