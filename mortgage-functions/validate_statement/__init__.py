import azure.functions as func
import logging
import json
import os
from requests_toolbelt.multipart import decoder
from azure.core.credentials import AzureKeyCredential
from azure.ai.documentintelligence import DocumentIntelligenceClient
from azure.ai.documentintelligence.models import DocumentContentFormat, AnalyzeDocumentRequest

if os.environ.get('AZURE_FUNCTIONS_ENVIRONMENT') == 'Development':
  adi_endpoint = os.environ.get('ADI-ENDPOINT')
  adi_key = os.environ.get('ADI-KEY')
else:
  from azure.identity import DefaultAzureCredential
  from azure.keyvault.secrets import SecretClient
  vault_url = "https://lmapp-kv.vault.azure.net/"
  credential = DefaultAzureCredential()
  secret_client = SecretClient(vault_url=vault_url, credential=credential)

  adi_endpoint = secret_client.get_secret('ADI-ENDPOINT').value
  adi_key = secret_client.get_secret('ADI-KEY').value

def main(req: func.HttpRequest) -> func.HttpResponse:
  logging.info('Python HTTP trigger function processed a request.')
  try:
    # Ensure content-type is multipart/form-data
    content_type = req.headers.get('Content-Type')
    if not content_type or 'multipart/form-data' not in content_type:
      logging.error(f"Invalid content type: {content_type}")
      return func.HttpResponse(json.dumps({"error": f"Invalid content type: {content_type}"}), status_code=400)
    
     # Decode the multipart form-data
    body = req.get_body()
    multipart_data = decoder.MultipartDecoder(body, content_type)

    # Extract files
    files = []
    for part in multipart_data.parts:
      # Check if the part is a file (has filename)
      content_disposition = part.headers.get(b'Content-Disposition', b'').decode()
      if 'filename=' in content_disposition:
        filename = content_disposition.split('filename=')[-1].strip('"')
        files.append((filename, part.content))

    if not files:
      return func.HttpResponse(
        json.dumps({"error": "No files found in request"}),
        status_code=400
      )

    adi_client = DocumentIntelligenceClient(
      endpoint=adi_endpoint,
      credential=AzureKeyCredential(adi_key),
      api_version="2024-11-30")

    results = []
    for filename, content in files:
      logging.info(f"File received: {filename}")

      poller = adi_client.begin_analyze_document(
        model_id = "prebuilt-layout",
        body = AnalyzeDocumentRequest(bytes_source=content),
        output_content_format = DocumentContentFormat.MARKDOWN
      )
    
      result = poller.result()
      logging.info(result)
      results.append(result.content) #### TODO: use LLM to parse this rather so it is a json with the fields we want to show

    return func.HttpResponse(
      json.dumps(results),
      status_code=200,
      mimetype="application/json"
    )

  except ValueError as e:
    logging.error(str(e))
    return func.HttpResponse(
      json.dumps({"error": str(e)}),
      status_code=400,
      mimetype="application/json"
    )