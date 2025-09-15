import axios from "axios";
import { Application, ApplicationMetaData } from "../types/application";
import { getAccessToken } from "./auth";
import { AccountInfo, IPublicClientApplication } from "@azure/msal-browser";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_FUNCTIONS_KEY = import.meta.env.VITE_AZURE_FUNCTIONS_KEY;

export const fetchApplications = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  user_id: string
): Promise<ApplicationMetaData[]> => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.get<ApplicationMetaData[]>(
      `${API_BASE_URL}/applications?user_id=${user_id}`,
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
        error.response?.data || "Failed to fetch applications from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const fetchApplicationDetail = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  applicationId: string
): Promise<Application> => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.get(
      `${API_BASE_URL}/applications/${applicationId}`,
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
        error.response?.data || "Failed to get the application data."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const updateStepData = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  applicationId: string,
  stepNumber: number,
  updateStepNumber: boolean,
  data: unknown
) => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    await axios.put(
      `${API_BASE_URL}/applications/${applicationId}/steps`,
      {
        stepNumber,
        data,
        updateStepNumber,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "x-functions-key": API_FUNCTIONS_KEY,
        },
      }
    );
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data ||
          "Failed to update the step data for the application."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const addApplication = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  applicationName: string
) => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.post(
      `${API_BASE_URL}/applications`,
      { applicationName },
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
        error.response?.data ||
          "Failed to create a new application from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const submitApplication = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  applicationId: string,
  actionType: string
) => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.put(
      `${API_BASE_URL}/applications/${applicationId}`,
      {
        actionType,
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
        error.response?.data ||
          "Failed to create a new application from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};
