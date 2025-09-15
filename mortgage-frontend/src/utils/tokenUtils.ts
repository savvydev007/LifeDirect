import { AccountInfo } from "@azure/msal-browser";

/**
 * Extracts user information from a JWT token.
 *
 * @param token - The JWT token (ID token or access token)
 * @returns An object containing the user's name, email, and admin status
 */
export const extractUserInfo = (
  activeAccount: AccountInfo | null
): { name: string; email: string; isAdmin: boolean; id: string } => {
  try {
    const given_name = activeAccount?.idTokenClaims?.["given_name"] ?? "";
    const family_name = activeAccount?.idTokenClaims?.["family_name"] ?? "";
    const full_name = `${given_name} ${family_name}`.trim();
    const email =
      activeAccount?.idTokenClaims?.["emails"] &&
      activeAccount?.idTokenClaims["emails"].length > 0
        ? activeAccount?.idTokenClaims["emails"][0]
        : "Unknown email";

    const isAdmin =
      activeAccount?.idTokenClaims?.["extension_UserisAdmin"] === true;

    const id = activeAccount?.idTokenClaims?.["sub"] ?? "";

    return { name: full_name, email, isAdmin, id };
  } catch (error) {
    console.error("Failed to decode token:", error);
    return {
      name: "Unknown User",
      email: "Unknown Email",
      isAdmin: false,
      id: "Invalid ID",
    };
  }
};
