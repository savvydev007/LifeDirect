import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateStepData } from "../api/application";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

export const useSetStepData = () => {
  const { instance, accounts } = useMsal();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      applicationId,
      stepNumber,
      updateStepNumber,
      data,
    }: {
      applicationId: string;
      stepNumber: number;
      updateStepNumber: boolean;
      data: unknown;
    }) =>
      updateStepData(
        instance,
        accounts[0],
        loginRequest.scopes[0],
        applicationId,
        stepNumber,
        updateStepNumber,
        data
      ),
    onSuccess: (_, { applicationId }) => {
      queryClient.removeQueries({
        queryKey: ["application", applicationId],
      });
    },
  });
};
