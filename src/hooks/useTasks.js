import { useQuery } from "@tanstack/react-query";
import { getTasksByProject } from "../services/api/taskApi";

export const useTasks = (projectId) => {
  return useQuery({
    queryKey: ["tasks", projectId],
    queryFn: () => getTasksByProject(projectId),
    enabled: !!projectId,
  });
};