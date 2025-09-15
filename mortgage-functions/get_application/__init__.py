from azure.functions import HttpResponse
import json
from shared.logger import logger
from shared.database import fetch_application_data, fetch_step_data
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

        user_id = decoded_token.get("sub", False)

        if not user_id:
            return HttpResponse(json.dump({"error": "Invalid Request User."}), mimetype="application/json", status_code=400)

        application_id = req.route_params.get("application_id")
        if not application_id:
            return HttpResponse(json.dumps({"error": "applicationId parameter is required"}), status_code=400, mimetype="application/json")
                
        # Fetch application metadata from PostgreSQL
        application_data = fetch_application_data(application_id)
        if not application_data:
            return HttpResponse(
                json.dumps({"error": "Application not found"}),
                status_code=404,
                mimetype="application/json"
            )
        
        if not (application_data.get("user_id") == user_id):
            return HttpResponse(json.dump({"error": "Authorization Error"}), mimetype="application/json", status_code=403)
        
        # Fetch step data
        step_data = fetch_step_data(application_id)

        response_data = {
            "application": application_data,
            "steps": step_data
        }

       # Return the response as JSON
        return HttpResponse(
            json.dumps(response_data),
            status_code=200,
            mimetype="application/json"
        )
    
    except Exception as e:
        return HttpResponse(f"Error: {str(e)}", status_code=500)
