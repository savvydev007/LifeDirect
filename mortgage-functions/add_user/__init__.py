import azure.functions as func
import json
from shared.auth_service import get_application_access_token
from shared.graph_service import add_user
from shared.auth_middleware import validate_admin

def main(req: func.HttpRequest) -> func.HttpResponse:
    try:
        # Validate token and ensure the user is an admin
        auth_header = req.headers.get("Authorization")
        if not auth_header:
            return func.HttpResponse("Unauthorized", status_code=401)
        
        token = auth_header.split(" ")[1]
        validate_admin(token)

        # Parse request body
        user_data = req.get_json()
        first_name = user_data.get("firstName")
        last_name = user_data.get("lastName")
        email = user_data.get("email")
        
        if not all([first_name, last_name, email]):
            return func.HttpResponse("Invalid input", status_code=400)

        # Add user to Azure AD B2C
        app_token = get_application_access_token()
        new_user = add_user(app_token, first_name, last_name, email)
        response = {
            "id": new_user.get("id"),
            "firstName": new_user.get("givenName"),
            "lastName": new_user.get("surname"),
            "email": new_user.get("mail") or new_user.get("userPrincipalName")
        }

        return func.HttpResponse(json.dumps(response), mimetype="application/json", status_code=201)
    except Exception as e:
        return func.HttpResponse(f"Error: {str(e)}", status_code=500)
