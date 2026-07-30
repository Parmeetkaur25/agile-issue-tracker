import api from "./axios";

export async function getTasksByProject(projectId) {
  const response = await api.get(`/tasks?projectId=${projectId}`);
  return response.data;
}

export async function createTask(task) {
  const response = await api.post("/tasks", task);
  return response.data;
}

export async function updateTaskStatus(taskId, status) {
  const response = await api.patch(`/tasks/${taskId}`, {
    status,
  });

  return response.data;
}