# ConveneNow Backend

## Setup & Run

1.  **Prerequisites**:
    *   Node.js installed.
    *   MongoDB installed and running locally on port 27017 (Default).

2.  **Install Dependencies**:
    ```bash
    cd backend
    npm install
    ```

3.  **Start Server**:
    *   For development (auto-restart):
        ```bash
        npm run dev
        ```
    *   For production:
        ```bash
        npm start
        ```

4.  **Verify**:
    *   Open browser or Postman/Curl to: `http://localhost:5001/`
    *   You should see: "ConveneNow API is running..."

## API Endpoints

*   **Auth**:
    *   `POST /api/auth/register` - Register user
    *   `POST /api/auth/login` - Login user
*   **Registrations**:
    *   `POST /api/registrations` - Register for a session
*   **Notes**:
    *   `GET /api/notes` - Get user notes
    *   `POST /api/notes` - Create note

## Environment Variables
Check `.env` file for configuration.
