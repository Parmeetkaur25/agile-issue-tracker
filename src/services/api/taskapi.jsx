import api from "./axios";

export const getTasks = async () => {
  const response = await api.get("/tasks");
  return response.data;
};

export const getTasksByProject = async (projectId) => {
  const response = await api.get(
    `/tasks?projectId=${projectId}`
  );

  return response.data;
};