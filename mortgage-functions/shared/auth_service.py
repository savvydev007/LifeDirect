from msal import ConfidentialClientApplication
from shared.logger import logger
from shared.config import CLIENT_ID, CLIENT_SECRET, TENANT_ID

def get_application_access_token():
    """
    Acquires an access token for Microsoft Graph API using the client credentials flow.
    """
    try:
        authority = f"https://login.microsoftonline.com/{TENANT_ID}"
        app = ConfidentialClientApplication(
            client_id=CLIENT_ID,
            authority=authority,
            client_credential=CLIENT_SECRET
        )
        scopes = ["https://graph.microsoft.com/.default"]
        result = app.acquire_token_for_client(scopes=scopes)

        if "access_token" in result:
            logger.info("Access token acquired successfully.")
            # logger.info(f"Access Token: {result['access_token']}")
            return result["access_token"]
        else:
            logger.error(f"Failed to acquire access token: {result.get('error_description')}")
            raise Exception("Could not acquire access token.")

    except Exception as e:
        logger.error(f"Error in get_access_token: {str(e)}")
        raise
