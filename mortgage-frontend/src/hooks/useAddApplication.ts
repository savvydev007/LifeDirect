import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMsal } from "@azure/msal-react";
import { useAuth } from "@/providers//AuthProvider";
import { addApplication } from "../api/application";
import { loginRequest } from "../authConfig";
export const useAddApplication = () => {
  const { instance, accounts } = useMsal();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newAppName: string) =>
      addApplication(instance, accounts[0], loginRequest.scopes[0], newAppName),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["application-list", user?.id],
      });
    },
    onError: (error) => {
      console.error("Error creating a new application:", error);
    },
  });
};
