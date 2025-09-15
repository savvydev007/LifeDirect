from azure.functions import HttpResponse
import json
from shared.logger import logger
from shared.database import fetch_application_metadata_list
from shared.auth_middleware import validate_token

def main(req):
    logger.info("Processing request for application data...")

    try:
        # Validate token and ensure the user is an admin
        auth_header = req.headers.get("Authorization")
        if not auth_header:
            return HttpResponse("Unauthorized", status_code=401)
        
        token = auth_header.split(" ")[1]
        decoded_token = validate_token(token)

        req_user_id = decoded_token.get("sub", False)

        if not req_user_id:
            return HttpResponse(json.dump({"error": "Invalid Request User."}), mimetype="application/json", status_code=400)
        
        user_id = req.params.get("user_id")
        if not user_id:
            return HttpResponse(
                json.dumps({"error": "Missing user_id in request parameters"}),
                status_code=400,
                mimetype="application/json"
            )
        
        if req_user_id != user_id:
            return HttpResponse(
                json.dumps({"error": "Permission Error"}),
                status_code=403,
                mimetype="application/json"
            )
        
        # Fetch application metadata from PostgreSQL
        application_data = fetch_application_metadata_list(user_id)

        return HttpResponse(json.dumps(application_data), mimetype="application/json", status_code=200)
    except Exception as e:
        return HttpResponse(f"Error: {str(e)}", status_code=500)
