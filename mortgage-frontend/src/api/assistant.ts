import axios from "axios";
import { getAccessToken } from "./auth";
import { AccountInfo, IPublicClientApplication } from "@azure/msal-browser";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_FUNCTIONS_KEY = import.meta.env.VITE_AZURE_FUNCTIONS_KEY;

export const askAssistant = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  query: string,
  context: string
): Promise<string> => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.post<string>(
      `${API_BASE_URL}/ask_assistant`,
      {
        query: query,
        context: context,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-functions-key": API_FUNCTIONS_KEY,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data || "Failed to get assistant answer from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};
