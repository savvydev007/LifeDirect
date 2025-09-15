import { useQuery } from "@tanstack/react-query";
import { fetchApplications } from "../api/application";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

export const useGetApplications = (userId: string) => {
  const { instance, accounts } = useMsal();
  return useQuery({
    queryKey: ["application-list", userId],
    queryFn: () =>
      fetchApplications(instance, accounts[0], loginRequest.scopes[0], userId),
  });
};
