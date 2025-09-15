import requests
from shared.logger import logger
from shared.config import EXTENSION_ID, TENANT_ID

GRAPH_API_BASE_URL = "https://graph.microsoft.com/v1.0"
TENANT_DOMAIN = "lifedirectmortgage.onmicrosoft.com"

def fetch_users(access_token: str):
    """
    Fetches the list of standard users from Azure AD B2C.

    Args:
        access_token (str): The application token for Microsoft Graph API.

    Returns:
        list: A list of user objects.

    Raises:
        Exception: If the API call fails.
    """
    url = f"{GRAPH_API_BASE_URL}/users"
    headers = {"Authorization": f"Bearer {access_token}"}
    params = {
        "$filter": "creationType eq 'LocalAccount'",
        "$select": f"id,surname,givenName,mail,extension_{EXTENSION_ID}_UserisAdmin"
    }

    try:
        logger.info("Fetching users from Microsoft Graph API.")
        response = requests.get(url, headers=headers, params=params)

        if response.status_code == 200:
            users = response.json().get("value", [])
            logger.info(f"Successfully fetched {len(users)} users.")
            return [
                {
                    "id": user.get("id"),
                    "firstName": user.get("givenName"),
                    "lastName": user.get("surname"),
                    "email": user.get("mail") or user.get("userPrincipalName")
                }
                for user in users if user.get(f"extension_{EXTENSION_ID}_UserisAdmin", False) == False
            ]
        else:
            logger.error(f"Graph API Error: {response.status_code} {response.text}")
            raise Exception(f"Failed to fetch users: {response.status_code} {response.text}")

    except Exception as e:
        logger.error(f"Error fetching users: {str(e)}")
        raise


def add_user(access_token: str, first_name: str, last_name: str, email: str):
    """
    Adds a new standard user to Azure AD B2C.

    Args:
        access_token (str): The application token for Microsoft Graph API.
        first_name (str): First name of the user.
        last_name (str): Last name of the user.
        email (str): Email address of the user.

    Returns:
        dict: The created user's details.

    Raises:
        Exception: If the API call fails.
    """
    url = f"{GRAPH_API_BASE_URL}/users"
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json"
    }

    # Request body for creating a user
    user_data = {
        "accountEnabled": True,
        "displayName": f"{first_name} {last_name}",
        "mailNickname": email.split("@")[0],
        "identities": [
            {
                "signInType": "emailAddress",
                "issuer": TENANT_DOMAIN,  # Use your tenant's domain
                "issuerAssignedId": email
            }
        ],
        "mail": email,
        "passwordProfile": {
            "forceChangePasswordNextSignIn": True,
            "password": "TempPass123!"  # Temporary password; change as needed
        },
        "givenName": first_name,
        "surname": last_name,
        "userType": "Member",  # Indicates this is a standard user
        f"extension_{EXTENSION_ID}_UserisAdmin": False
    }

    try:
        logger.info(f"Adding new user: {email}")
        response = requests.post(url, headers=headers, json=user_data)

        if response.status_code == 201:
            logger.info(f"User {email} added successfully.")
            return response.json()
        else:
            logger.error(f"Graph API Error: {response.status_code} {response.text}")
            raise Exception(f"Failed to add user: {response.status_code} {response.text}")

    except Exception as e:
        logger.error(f"Error adding user: {str(e)}")
        raise
