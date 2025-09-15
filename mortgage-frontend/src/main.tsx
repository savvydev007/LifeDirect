import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  AccountInfo,
  AuthenticationResult,
  EventType,
  PublicClientApplication,
} from "@azure/msal-browser";
import "./index.css";
import App from "./App.tsx";

import { msalConfig } from "./authConfig.ts";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

const msalInstance = new PublicClientApplication(msalConfig);

if (
  !msalInstance.getActiveAccount() &&
  msalInstance.getAllAccounts().length > 0
) {
  msalInstance.setActiveAccount(msalInstance.getAllAccounts()[0]);
}

msalInstance.addEventCallback((event) => {
  if (
    (event.eventType === EventType.LOGIN_SUCCESS ||
      event.eventType === EventType.ACQUIRE_TOKEN_SUCCESS ||
      event.eventType === EventType.SSO_SILENT_SUCCESS) &&
    event.payload
  ) {
    const payload = event.payload as AuthenticationResult;
    msalInstance.setActiveAccount(payload.account as AccountInfo);
  }
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App instance={msalInstance} />
  </StrictMode>
);
