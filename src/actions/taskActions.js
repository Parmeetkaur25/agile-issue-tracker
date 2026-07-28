import { redirect } from "react-router";

import { createTask} from "../services/api/taskApi"


export async function createTaskAction({ request }) {

  const formData = await request.formData();


  const task = Object.fromEntries(formData);


  // Validation

  if (
    !task.title ||
    !task.status ||
    !task.projectId
  ) {
    return {
      message:
        "Title, Status and Project are required.",
    };
  }


  const newTask = {
    ...task,

    projectId: Number(task.projectId),

    createdAt:
      new Date().toLocaleDateString(),

  };


  await createTask(newTask);


  return redirect(
    `/project/${task.projectId}`
  );
}