from azure.storage.blob import BlobServiceClient
from shared.config import BLOB_CONNECTION_STRING, BLOB_CONTAINER_NAME

# Initialize BlobServiceClient once
blob_service_client = BlobServiceClient.from_connection_string(BLOB_CONNECTION_STRING)

def generate_blob_url(blob_path):
    """
    Generate a public URL for a blob in Azure Blob Storage.
    Args:
        blob_path (str): Path to the blob in the container.
    Returns:
        str: Public URL to access the blob.
    """
    try:
        blob_client = blob_service_client.get_blob_client(container=BLOB_CONTAINER_NAME, blob=blob_path)
        return blob_client.url
    except Exception as e:
        raise RuntimeError(f"Failed to generate blob URL: {str(e)}")
