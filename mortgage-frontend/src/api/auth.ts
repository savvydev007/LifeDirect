import {
  AccountInfo,
  InteractionRequiredAuthError,
  IPublicClientApplication,
} from "@azure/msal-browser";

export const getAccessToken = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string
): Promise<string> => {
  try {
    const tokenResponse = await msalInstance.acquireTokenSilent({
      account: account,
      scopes: [scope],
    });
    return tokenResponse.accessToken;
  } catch (err) {
    if (err instanceof InteractionRequiredAuthError) {
      const tokenResponse = await msalInstance.acquireTokenPopup({
        scopes: [scope],
      });
      return tokenResponse.accessToken;
    }
    console.error("Failed to acquire token:", err);
    throw err;
  }
};
