import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/userManagement";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

export const useUserList = () => {
  const { instance, accounts } = useMsal();
  return useQuery({
    queryKey: ["users"],
    queryFn: () => fetchUsers(instance, accounts[0], loginRequest.scopes[0]),
  });
};
