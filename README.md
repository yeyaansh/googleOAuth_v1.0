enviornment variables required:

PORT =
MONGODB_URI = 
DATABASE_NAME =
GOOGLE_CLIENT_ID =
GOOGLE_CLIENT_SECRET =
JWT_SECRET_KEY =
JWT_EXPIRY_TIME = 
COOKIE_EXPIRY_TIME =

in GoogleOAuthWrapper function having path "client\src\utils\googleAuth" replace "<REPLACE_THIS_PLACE_WITH_YOUR_GOOGLE_CLIENT_ID">" with google_client_id


now manage your frontend, its routing, state, UI and so on...

note: this approach is not very secure because your client_id is still exposed on your frontend side.. so please take safety measure...