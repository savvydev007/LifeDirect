import { useMutation } from "@tanstack/react-query";
import { addUser } from "../api/userManagement";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";
import { User } from "../types/user";
export const useAddUser = (refetchUsers: () => void) => {
  const { instance, accounts } = useMsal();
  return useMutation({
    mutationFn: (newUser: User) =>
      addUser(instance, accounts[0], loginRequest.scopes[0], newUser),
    onSuccess: () => {
      // Refetch user list on successful addition
      refetchUsers();
    },
    onError: (error) => {
      console.error("Error adding user:", error);
    },
  });
};
