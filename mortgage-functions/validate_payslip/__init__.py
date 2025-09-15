import azure.functions as func
import logging
import json
import os
from requests_toolbelt.multipart import decoder
from azure.core.credentials import AzureKeyCredential
from azure.ai.documentintelligence import DocumentIntelligenceClient
from azure.ai.documentintelligence.models import AnalyzeDocumentRequest, DocumentContentFormat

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

def generate_markdown_tables(tables):
    """
    Generates a list of markdown strings, where each string represents a table.
    Args:
        tables: A list of dictionaries, where each dictionary represents a table.
    Returns:
        A list of markdown strings.
    """
    markdown_tables = []

    for table in tables:
        rows = table['rowCount']
        cols = table['columnCount']
        cells = table['cells']

        # Create a 2D array to represent the table
        grid = [['' for _ in range(cols)] for _ in range(rows)]

        # Populate the grid with cell content
        for cell in cells:
            row_index = cell['rowIndex']
            col_index = cell['columnIndex']
            content = cell.get('content', '')
            col_span = cell.get('columnSpan', 1)

            # Handle colspan by filling multiple cells
            for i in range(col_span):
                if col_index + i < cols:
                    grid[row_index][col_index + i] = content

        # Generate markdown table string
        table_str = ""
        for r_index, row in enumerate(grid):
            if r_index == 1:
                table_str += "| " + " --- | " * cols + "\n"
            table_str += "| " + " | ".join(row) + " |\n"

        markdown_tables.append(table_str)

    return markdown_tables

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
        model_id = "prebuilt-invoice",
        body = AnalyzeDocumentRequest(bytes_source=content),
        output_content_format = DocumentContentFormat.MARKDOWN
      )

      result = poller.result()
      logging.info(result)

      allTables = generate_markdown_tables(result.tables)
      fields = {}
      for field in result.documents[0].fields:
        fields[field] = result.documents[0].fields[field].content

      fields['tables'] = allTables

      results.append(fields)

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