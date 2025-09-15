import azure.functions as func
import logging
import json
import os
from langchain_openai import AzureChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

if os.environ.get('AZURE_FUNCTIONS_ENVIRONMENT') == 'Development':
  openai_endpoint = os.environ.get('OPENAI-ENDPOINT')
  openai_deployment = os.environ.get('OPENAI-DEPLOYMENT')
  openai_key = os.environ.get('OPENAI-KEY')
else:
  from azure.identity import DefaultAzureCredential
  from azure.keyvault.secrets import SecretClient
  vault_url = "https://lmapp-kv.vault.azure.net/"
  credential = DefaultAzureCredential()
  secret_client = SecretClient(vault_url=vault_url, credential=credential)

  openai_endpoint = secret_client.get_secret('OPENAI-ENDPOINT').value
  openai_deployment = secret_client.get_secret('OPENAI-DEPLOYMENT').value
  openai_key = secret_client.get_secret('OPENAI-KEY').value

def main(req: func.HttpRequest) -> func.HttpResponse:
  logging.info('Python HTTP trigger function processed a request.')
  try:
    req_body = req.get_json()
    logging.info(f'Request body: {req_body}')  # Log request body for debugging

    context_file_path = os.path.join(os.path.dirname(__file__), 'context.json')
    with open(context_file_path) as f:
      context = json.load(f)

    context = context.get(req_body['context'])

    llm = AzureChatOpenAI(
      azure_endpoint=openai_endpoint,
      openai_api_version="2024-02-01",
      deployment_name=openai_deployment,
      openai_api_key=openai_key,
      openai_api_type="azure",
      temperature=0
    )

    try:
      if req_body['query'] == 'layman':
        messages = [
          SystemMessage(content="You are an expert mortgage broker. Your client has asked you to explain the meaning of a document. Explain it to them in the simplest terms possible. Keep the explanation brief, under 500 words and use markdown formatting to make things clear. Only provide the explanation, no chit-chat."),
          HumanMessage(content=f"This is the information your client would like you to explain: {context}")
        ]
        response = llm.invoke(messages)
      elif req_body['query'] == 'faqs':
        messages = [
          SystemMessage(content="You are an expert mortgage broker. Your client has asked you to answer a question about some information. Answer their question in the simplest terms possible. Keep the answer brief, under 200 words and use markdown formatting to make things clear. Only provide the answer, no chit-chat."),
          HumanMessage(content=f"This is the information your client would like you to explain: {context}. Here is their question: 'What is your fee structure?'")
        ]
        response = llm.invoke(messages)
      else:
        messages = [
          SystemMessage(content="You are an expert mortgage broker. Your client has asked you to answer a question about some information. Answer their question in the simplest terms possible. Keep the answer brief, under 200 words and use markdown formatting to make things clear. Only provide the answer, no chit-chat."),
          HumanMessage(content=f"This is the information your client would like you to explain: {context}. Here is their question: '{req_body['query']}'")
        ]
        response = llm.invoke(messages)
      return func.HttpResponse(
        json.dumps(response.content),
        status_code=200,
        mimetype="application/json"
      )
    except:
      logging.error(f'Error calling OpenAI: {e}')
    return func.HttpResponse(
      json.dumps({"error": "Error calling OpenAI"}),
      status_code=400,
      mimetype="application/json"
    )

  except ValueError as e:
    logging.error(f'Error parsing JSON: {e}')  # Log JSON parsing errors
    return func.HttpResponse(
      json.dumps({"error": "Invalid JSON"}),
      status_code=400,
      mimetype="application/json"
    )