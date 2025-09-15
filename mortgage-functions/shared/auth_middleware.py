import requests
from jose import jwt
import base64
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.backends import default_backend
from shared.logger import logger
from shared.errors import UnauthorizedError, ForbiddenError
from jwt import ExpiredSignatureError, InvalidTokenError
from shared.config import JWT_ALGORITHM, TENANT_NAME, APP_CLIENT_ID, TENANT_ID

ISSUER_URL = f"https://{TENANT_NAME}.b2clogin.com/{TENANT_ID}/v2.0/"
JWKS_URI = f"https://{TENANT_NAME}.b2clogin.com/{TENANT_NAME}.onmicrosoft.com/B2C_1_mortgage_signin/discovery/v2.0/keys"

def jwks_to_pem(jwks, kid):
    for key in jwks["keys"]:
        if key["kid"] == kid:  # Match the Key ID (kid)
            public_numbers = rsa.RSAPublicNumbers(
                e=int.from_bytes(base64.urlsafe_b64decode(key["e"] + "=="), "big"),
                n=int.from_bytes(base64.urlsafe_b64decode(key["n"] + "=="), "big")
            )
            public_key = public_numbers.public_key(default_backend())
            pem = public_key.public_bytes(
                encoding=serialization.Encoding.PEM,
                format=serialization.PublicFormat.SubjectPublicKeyInfo,
            )
            return pem
    raise ValueError("Key ID not found in JWKS")

def validate_token(token):
    """
    Decodes and validates the JWT token using Azure AD public keys.
    """
    try:
        # Decode the token and verify its signature
        jwks = requests.get(JWKS_URI).json()
        unverified_header = jwt.get_unverified_header(token)
        kid = unverified_header["kid"]
        pem_key = jwks_to_pem(jwks, kid)
        decoded_token = jwt.decode(
            token,
            pem_key,
            audience=APP_CLIENT_ID,
            issuer=ISSUER_URL,
            options={"verify_exp": True}, 
            algorithms=JWT_ALGORITHM
        )

        return decoded_token
    except ExpiredSignatureError:
        raise UnauthorizedError("Token has expired.")
    except InvalidTokenError as e:
        raise UnauthorizedError(f"Invalid token: {str(e)}")
    except KeyError:
        raise UnauthorizedError("Token missing required claims.")

def validate_admin(token: str) -> None:
    """
    Validates a JWT token and checks if the user is an admin.
    
    Args:
        token (str): The JWT token to validate.

    Raises:
        UnauthorizedError: If the token is invalid or expired.
        ForbiddenError: If the user is not an admin.
    """
    decoded_token = validate_token(token)

    # Check for the "UserisAdmin" claim
    is_admin = decoded_token.get("extension_UserisAdmin", False) == True

    if not is_admin:
        raise ForbiddenError("Access denied: User is not an admin.")
