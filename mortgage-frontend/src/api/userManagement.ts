import axios from "axios";
import { User } from "../types/user";
import { getAccessToken } from "./auth";
import { AccountInfo, IPublicClientApplication } from "@azure/msal-browser";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_FUNCTIONS_KEY = import.meta.env.VITE_AZURE_FUNCTIONS_KEY;

export const fetchUsers = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string
): Promise<User[]> => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.get<User[]>(`${API_BASE_URL}/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-functions-key": API_FUNCTIONS_KEY,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data || "Failed to fetch users from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const addUser = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  user: User
) => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.post(`${API_BASE_URL}/users`, user, {
      headers: {
        Authorization: `Bearer ${token}`,
        "x-functions-key": API_FUNCTIONS_KEY,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data || "Failed to create a new user from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};
