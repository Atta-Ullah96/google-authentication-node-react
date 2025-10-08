<<<<<<< HEAD
# continuewithgoogle🔐 Google Authentication (Continue with Google)

This project demonstrates how to integrate Google Authentication into a web application using React.js (frontend) and Node.js (backend).
It includes both the setup of Google OAuth credentials and the complete implementation of verifying users through Google login.

🚀 Overview

Nowadays, users prefer signing in with a single click instead of creating new accounts everywhere.
Google Authentication allows users to log in securely using their Google account — providing a smooth, trusted, and fast experience.

This project covers:

Creating and configuring a project in Google Developer Console

Implementing Continue with Google on the frontend

Verifying Google tokens on the backend using google-auth-library

Understanding One Tap Login, FedCM, and Consent Screen

🧩 Step 1: Create a Project in Google Developer Console

Visit Google Cloud Console
.

Create a new project.

Go to APIs & Services → Credentials.

Click Create Credentials → OAuth Client ID.
http://localhost:3000
http://localhost:5000
Add your Authorized redirect URIs if required.

After creating, you’ll get a Client ID — copy it for later use.

⚙️ Step 2: Configure the Consent Screen

Before using Google login, you need to set up the OAuth Consent Screen:

In the Google Cloud Console, go to OAuth consent screen.

Choose External and click Create.

Add details like:

App Name

User Support Email

Developer Contact Information

Optionally, add your logo and branding.

Add the authorized domains (e.g., localhost for local testing).

Save and publish the app.
💻 Step 3: Frontend Setup (React.js)

Install the required library:
npm install @react-oauth/google
import React from "react";
import { GoogleLogin, googleLogout } from "@react-oauth/google";
import jwt_decode from "jwt-decode";

function App() {
  const handleLoginSuccess = (credentialResponse) => {
    console.log(credentialResponse);
    const token = credentialResponse.credential;

    // Send this token to your backend for verification
    fetch("http://localhost:5000/api/auth/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
  };

  return (
    <div>
      <GoogleLogin
        onSuccess={handleLoginSuccess}
        onError={() => console.log("Login Failed")}
      />
    </div>
  );
}

export default App;

🛠️ Step 4: Backend Setup (Node.js + Express)
import express from "express";
import cors from "cors";
import { OAuth2Client } from "google-auth-library";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OAuth2Client("YOUR_GOOGLE_CLIENT_ID");

app.post("/api/auth/google", async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: "YOUR_GOOGLE_CLIENT_ID",
    });

    const payload = ticket.getPayload();
    console.log("User Info:", payload);

    // Example user info
    const { name, email, picture } = payload;

    // Here, you can create or find the user in your database

    res.status(200).json({ name, email, picture });
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Invalid Token" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
⚡ Step 5: Understanding One Tap Login & FedCM
🧠 One Tap Login

Google’s One Tap Login allows users to sign in with just a single click — no pop-ups or redirects.
To use it, you must add your localhost URLs (e.g., http://localhost:3000) under Authorized JavaScript Origins.

🔗 FedCM (Federated Credential Management)

It’s Google’s new approach to improve privacy and security while using third-party authentication.
If enabled, Google handles sign-ins through FedCM instead of the old iframe method.


📦 Technologies Used

Frontend: React.js, @react-oauth/google

Backend: Node.js, Express.js, google-auth-library

Auth Provider: Google OAuth 2.0


Choose Web Application as the application type.

Add your Authorized JavaScript Origins:
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
>>>>>>> d323603 (Initial commit: Added Google authentication project)
