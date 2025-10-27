import React from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import GoogleLoginPage from "../../pages/auth/login";

const GoogleOAuthWrapper = () => {
  return (
    <div>
      <GoogleOAuthProvider clientId="<REPLACE_THIS_PLACE_WITH_YOUR_GOOGLE_CLIENT_ID>">
        <GoogleLoginPage />
      </GoogleOAuthProvider>
    </div>
  );
};

export default GoogleOAuthWrapper;
