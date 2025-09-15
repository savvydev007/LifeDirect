import json
from shared.auth_middleware import validate_token
from shared.logger import logger
from shared.database import set_application_submitted, set_application_cancelled
from azure.functions import HttpResponse

def main(req):
    logger.info("Processing request for submitting application data...")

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
        
        # TODO: User_id validation
        
        application_id = req.route_params.get("application_id")
        if not application_id:
            return HttpResponse(json.dumps({"error": "applicationId parameter is required"}), status_code=400, mimetype="application/json")
                        
        # Parse request body
        app_data = req.get_json()
        actionType = app_data.get("actionType", "")

        if not actionType == "Submit" and not actionType == 'Cancel':
            return HttpResponse(json.dumps({"error": "Invalid action type. It should be Submit or Cancel."}), status_code=400, mimetype="application/json")
            
        if actionType == "Submit":
          set_application_submitted(application_id)
        elif actionType == "Cancel":
          set_application_cancelled(application_id)

       # Return the response as JSON
        return HttpResponse(
            f"{actionType} action has been taken successfully.",
            status_code=200,
            mimetype="application/json"
        )
    
    except Exception as e:
        return HttpResponse(f"Error: {str(e)}", status_code=500)
