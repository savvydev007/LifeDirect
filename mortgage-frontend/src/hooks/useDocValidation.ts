import { useMutation } from "@tanstack/react-query";
import { validateDocument } from "../api/validation";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

export const useDocValidation = () => {
  const { instance, accounts } = useMsal();
  return useMutation({
    mutationFn: ({
      docType,
      formData,
    }: {
      docType: string;
      formData: FormData;
    }) =>
      validateDocument(
        instance,
        accounts[0],
        loginRequest.scopes[0],
        docType,
        formData
      ),
  });
};