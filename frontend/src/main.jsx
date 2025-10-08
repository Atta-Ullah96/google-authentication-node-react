import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ToastProvider } from './contextProvider/toast/index.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={"721057110838-j77b4ff3dub39jhr8lj0i4j93197cenr.apps.googleusercontent.com"}>
 <ToastProvider>

    <App />
 </ToastProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
)
