import os

# Azure AD B2C Configurations
TENANT_ID = os.getenv("TENANT_ID")
CLIENT_ID = os.getenv("CLIENT_ID")
APP_CLIENT_ID = os.getenv("APP_CLIENT_ID")
CLIENT_SECRET = os.getenv("CLIENT_SECRET")
EXTENSION_ID = os.getenv("EXTENSION_ID")
TENANT_NAME = os.getenv("TENANT_NAME")

JWT_ALGORITHM = "RS256"  # Azure AD B2C typically uses RS256

# PostgreSQL Configuration
DB_CONFIG = {
    "dbname": os.getenv("DB_NAME"),
    "user": os.getenv("DB_USER"),
    "password": os.getenv("DB_PASSWORD"),
    "host": os.getenv("DB_HOST"),
    "port": os.getenv("DB_PORT"),
}

# Azure Blob Storage Configuration
BLOB_CONNECTION_STRING = os.getenv("AZURE_BLOB_CONNECTION_STRING")
BLOB_CONTAINER_NAME = os.getenv("BLOB_CONTAINER_NAME", "your_container_name")