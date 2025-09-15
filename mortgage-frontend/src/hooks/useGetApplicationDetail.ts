import { useQuery } from "@tanstack/react-query";
import { fetchApplicationDetail } from "../api/application";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";

export const useGetApplicationDetail = (appId: string) => {
  const { instance, accounts } = useMsal();
  return useQuery({
    queryKey: ["application", appId],
    queryFn: () =>
      fetchApplicationDetail(
        instance,
        accounts[0],
        loginRequest.scopes[0],
        appId
      ),
  });
};
