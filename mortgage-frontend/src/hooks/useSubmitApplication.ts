import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMsal } from "@azure/msal-react";
import { useAuth } from "@/providers//AuthProvider";
import { submitApplication } from "../api/application";
import { loginRequest } from "../authConfig";
export const useSubmitApplication = (isCancelAction?: boolean) => {
  const { instance, accounts } = useMsal();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newAppName: string) =>
      submitApplication(
        instance,
        accounts[0],
        loginRequest.scopes[0],
        newAppName,
        isCancelAction ? "Cancel" : "Submit"
      ),
    onSuccess: () => {
      queryClient.resetQueries({
        queryKey: ["application-list", user?.id],
      });
    },
    onError: (error) => {
      console.error("Error creating a new application:", error);
    },
  });
};
