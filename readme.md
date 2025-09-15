# App: Mortgage Onboarding Tool

This project contains two main parts:

1. **Frontend**: A React app built using Vite.
2. **Backend**: Python Azure Functions backend.

The following steps will guide you through running both the frontend and backend locally.

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js** (v16 or later) – for the React frontend.
- **Python** (v3.8 or later) – for the Python Azure Functions backend.
- **Azure Functions Core Tools** – to run Azure Functions locally.
- **Git** – to clone the repository.
- **Visual Studio Code** (or your preferred code editor).

Additionally, ensure the following tools are available on your system:

- **yarn** (comes with Node.js)
- **pip** (comes with Python)

## Step 1: Clone the Repository

Clone the project repository to your local machine:

```bash
git clone <repository-url>
cd <project-directory>
```

## Step 2: Setting Up the Frontend

### 2.1 Install Dependencies

Navigate to the frontend directory and install the dependencies:

```bash
cd mortgage-frontend
yarn
```

### 2.2 Running the React App

To run the React app locally, use the following command:

```bash
yarn dev
```

This will start the Vite development server. The frontend should be accessible at <http://localhost:5173>.

## Step 3: Setting Up the Backend

### 3.1 Install Dependencies

Navigate to the backend directory and install the necessary Python dependencies:

```bash
cd mortgage-functions
pip install -r requirements.txt
```

### 3.2 Setting Up Azure Functions

To run Azure Functions locally, ensure that the Azure Functions Core Tools are installed. You can install them globally via npm:

```bash
npm install -g azure-functions-core-tools@4
```

If you have installed the Azure Functions Core Tools correctly, you can start the backend with:

```bash
func start
```

This will start the local Azure Functions runtime and you can access your backend functions at <http://localhost:7071>.

## Step 4: Configuring Environment Variables

Both the frontend and backend might need certain environment variables for proper operation. Create .env files where needed.

### Frontend .env (React app)

Copy and Paste the `.env.exmaple` file and rename it to `.env`.

In `.env` file, fill the variables with correct values.

```env
VITE_API_BASE_URL = 
VITE_AZURE_B2C_SIGNIN_POLICY = 
VITE_AZURE_B2C_RESET_PASSWORD_POLICY = 
VITE_AZURE_B2C_EDIT_PROFILE_POLICY = 
VITE_AZURE_B2C_TENANT = 
VITE_AZURE_B2C_WEB_APP_ID = 
VITE_AZURE_FUNCTIONS_KEY = 
```

### Backend local.settings.json (Azure Functions)

Create `local.settings.json` file in `mortgage-functions` directory.

Fill the necessary variables.

```env
{
  "IsEncrypted": false,
  "Values": {
    "FUNCTIONS_WORKER_RUNTIME": "python",
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    "TENANT_ID": <TENANT_ID>,
    "CLIENT_ID": <CLIENT_ID>,
    "APP_CLIENT_ID": <APP_CLIENT_ID>,
    "CLIENT_SECRET": <CLIENT_SECRET>,
    "EXTENSION_ID": <EXTENSION_ID>,
    "TENANT_NAME": "lifedirectmortgage",
    "DB_NAME": <DB_NAME>,
    "DB_USER": <DB_USER>,
    "DB_PASSWORD": <DB_PASSWORD>,
    "DB_HOST": <DB_HOST>,
    "DB_PORT": <DB_PORT>,
  },
  "HOST": {
    "CORS": "*"
  }
}
```