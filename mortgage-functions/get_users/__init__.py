import azure.functions as func
import json
from shared.auth_service import get_application_access_token
from shared.graph_service import fetch_users
from shared.auth_middleware import validate_admin

def main(req: func.HttpRequest) -> func.HttpResponse:
    try:
        # Validate token and ensure the user is an admin
        auth_header = req.headers.get("Authorization")
        if not auth_header:
            return func.HttpResponse("Unauthorized", status_code=401)
        
        token = auth_header.split(" ")[1]
        validate_admin(token)

        # Get application token and fetch users
        app_token = get_application_access_token()
        users = fetch_users(app_token)

        return func.HttpResponse(json.dumps(users), mimetype="application/json", status_code=200)
    except Exception as e:
        return func.HttpResponse(f"Error: {str(e)}", status_code=500)
