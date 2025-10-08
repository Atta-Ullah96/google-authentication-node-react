import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { continueWithGoogle } from "../../components/apis/googleApi";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const Navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Send to backend: /auth/login
    console.log("Login with:", email, password);
  };


async function handleGitHub(){
 window.location.href = "http://localhost:5000/api/auth/github";
}

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        {/* OAuth Buttons */}
        <div className="mt-6 space-y-2">
          <GoogleLogin
            onSuccess={async (credentialResponse) => {
              const result = await continueWithGoogle(
                credentialResponse.credential
              );
              if (result.success) {
                Navigate("/");
              }
            }}
            onError={() => {
              console.log("Login Failed");
            }}
            useOneTap
          />
          ;
          <button onClick={handleGitHub} className="w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-900">
            Continue with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
