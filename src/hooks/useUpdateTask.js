import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTaskStatus } from "../services/api/taskApi";

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, status }) =>
      updateTaskStatus(taskId, status),

    onMutate: async ({ taskId, status, projectId }) => {
      // Stop outgoing refetches
      await queryClient.cancelQueries({
        queryKey: ["tasks", projectId],
      });

      // Save previous cache
      const previousTasks = queryClient.getQueryData([
        "tasks",
        projectId,
      ]);

      // Optimistically update cache
      queryClient.setQueryData(
        ["tasks", projectId],
        (oldTasks = []) =>
          oldTasks.map((task) =>
            String(task.id) === String(taskId)
              ? {
                  ...task,
                  status,
                }
              : task
          )
      );

      return { previousTasks };
    },

    onError: (error, variables, context) => {
      // Rollback
      queryClient.setQueryData(
        ["tasks", variables.projectId],
        context?.previousTasks
      );

      alert("Failed to update task.");
      console.error(error);
    },

    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["tasks", variables.projectId],
      });
    },
  });
};