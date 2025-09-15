from azure.functions import HttpRequest, HttpResponse
import json
from shared.database import update_step_data, update_application_step_number
from shared.auth_middleware import validate_token
from shared.logger import logger

def main(req: HttpRequest) -> HttpResponse:
    logger.info("Processing request for updating step data...")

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
        
        application_id = req.route_params.get("application_id")
        if not application_id:
            return HttpResponse("Missing application_id in the path", status_code=400)
        
        # TODO user_id validation

        request_body = req.get_json()
        step_number = request_body.get("stepNumber", 0)
        step_data = request_body.get("data")
        update_step_number = request_body.get("updateStepNumber", False) == True
        
        # Validate input
        if not all([str(step_number), step_data]):
            return HttpResponse(
                "Missing required fields: step_number or data.",
                status_code=400
            )
        
        update_step_data(application_id, step_number, step_data)

        if update_step_number:
            update_application_step_number(application_id, step_number+1)

        return HttpResponse(
                "Step data updated successfully",
                status_code=200
            )

    except Exception as e:
        return HttpResponse(f"Error: {str(e)}", status_code=500)
