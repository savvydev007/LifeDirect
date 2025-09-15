import axios from "axios";
import { getAccessToken } from "./auth";
import { AccountInfo, IPublicClientApplication } from "@azure/msal-browser";
import { ValidationResponse } from "../types/docvalidation";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_FUNCTIONS_KEY = import.meta.env.VITE_AZURE_FUNCTIONS_KEY;

export const validateDocument = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  docType: string,
  formData: FormData
): Promise<ValidationResponse[]> => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.post<ValidationResponse[]>(
      `${API_BASE_URL}/validate_${docType}`,
      formData,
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
        error.response?.data || "Failed to get document validation from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};


// Need to send back error from function - this is not currently happening