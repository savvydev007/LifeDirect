import { IdTokenClaims } from "@azure/msal-browser";

/**
 * Compare the token issuing policy with a specific policy name
 * @param {object} idTokenClaims - Object containing the claims from the parsed token
 * @param {string} policyToCompare - ID/Name of the policy as expressed in the Azure portal
 * @returns {boolean}
 */
export function compareIssuingPolicy(
  idTokenClaims: IdTokenClaims,
  policyToCompare: string
) {
  const tfpMatches =
    idTokenClaims["tfp"] &&
    idTokenClaims["tfp"].toLowerCase() === policyToCompare.toLowerCase();
  const acrMatches =
    idTokenClaims["acr"] &&
    idTokenClaims["acr"].toLowerCase() === policyToCompare.toLowerCase();
  return tfpMatches || acrMatches;
}
