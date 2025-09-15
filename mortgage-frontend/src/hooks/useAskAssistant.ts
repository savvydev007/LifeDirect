import { useMutation } from "@tanstack/react-query";
import { askAssistant } from "../api/assistant";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

export const useAskAssistant = () => {
  const { instance, accounts } = useMsal();
  return useMutation({
    mutationFn: ({
      question,
      context,
    }: {
      question: string;
      context: string;
    }) =>
      askAssistant(
        instance,
        accounts[0],
        loginRequest.scopes[0],
        question,
        context
      ),
  });
};
