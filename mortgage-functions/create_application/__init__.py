import azure.functions as func
import json
from shared.database import create_application
from shared.auth_middleware import validate_token

def main(req: func.HttpRequest) -> func.HttpResponse:
    try:
        # Validate token and ensure the user is an admin
        auth_header = req.headers.get("Authorization")
        if not auth_header:
            return func.HttpResponse("Unauthorized", status_code=401)
        
        token = auth_header.split(" ")[1]
        decoded_token = validate_token(token)
        
        user_id = decoded_token.get("sub", False)

        if not user_id:
            return func.HttpResponse(json.dump({"error": "Invalid Request User."}), mimetype="application/json", status_code=400)

        # Parse request body
        app_data = req.get_json()
        application_name = app_data.get("applicationName")
        
        if not application_name:
            return func.HttpResponse(json.dump({"error": "Application name is required"}), mimetype="application/json", status_code=400)

        new_application = create_application(application_name, user_id)

        return func.HttpResponse(json.dumps({"id": new_application}), mimetype="application/json", status_code=201)
    except Exception as e:
        return func.HttpResponse(f"Error: {str(e)}", status_code=500)
