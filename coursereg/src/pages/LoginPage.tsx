import React, { useState } from "react";
import "../styles/formFields.css";

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [serverError, setServerError] = useState("");

  const handleGoogleLogin = async () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

    try {
      const response = await fetch(`${apiBaseUrl}/api/heartbeat`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`Heartbeat failed with status ${response.status}`);
      }

      window.location.href = `${apiBaseUrl}/oauth2/authorization/google`;
    } catch (err) {
      console.error("Google login heartbeat failed", err);
      setServerError("Server is down. Please try again after some time.");
    }
  };


  if (serverError)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
        }}
      >
        <div
          style={{
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: "3rem",
            color: "#000000",
            textAlign: "center",
          }}
        >
          {serverError}
        </div>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "2rem 2.5rem",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h1
          style={{
            margin: 0,
            marginBottom: "2rem",
            fontSize: "1.8rem",
            textAlign: "center",
            color: "#333333",
            fontWeight: 500,
          }}
        >
          Login
        </h1>

        <div style={{ textAlign: 'center' }}>

          <button
            type="button"
            onClick={handleGoogleLogin}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              width: "100%",
              padding: "0.7rem 1.2rem",
              borderRadius: "4px",
              border: "1px solid #4285F4",
              backgroundColor: "#ffffff",
              color: "#5F6368",
              fontSize: "1rem",
              fontWeight: 500,
              cursor: "pointer",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              transition: "background-color 0.2s, box-shadow 0.2s"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
              e.currentTarget.style.backgroundColor = '#f8f9fa';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
              e.currentTarget.style.backgroundColor = '#ffffff';
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5781 9.20156C17.5781 8.54062 17.5203 7.86875 17.3953 7.21484H9V11.0359H13.8453C13.6828 12.0422 13.0812 12.9281 12.1 13.5094V15.6437H14.9C16.6578 14.025 17.5781 11.7781 17.5781 9.20156Z" fill="#4285F4"/>
              <path d="M9 18C11.4016 18 13.4469 17.1844 14.9 15.6422L12.1 13.5078C11.3078 14.0359 10.2906 14.3344 9 14.3344C6.68281 14.3344 4.70781 12.8469 4.01094 10.7852H1.10781V12.9562C2.55781 15.8156 5.57969 18 9 18Z" fill="#34A853"/>
              <path d="M4.0125 10.7859C3.8125 10.1859 3.7 9.54375 3.7 8.88125C3.7 8.21875 3.8125 7.57656 4.0125 6.97656V4.80566H1.10781C0.404688 6.11094 0 7.59531 0 9.1875C0 10.7797 0.404688 12.2641 1.10781 13.5694L4.0125 10.7859Z" fill="#FBBC05"/>
              <path d="M9 3.65625C10.35 3.65625 11.5594 4.11094 12.5219 5.00313L15.0094 2.51562C13.4453 1.05 11.4016 0.1875 9 0.1875C5.57969 0.1875 2.55781 2.3625 1.10781 5.23047L4.0125 7.40156C4.70781 5.33984 6.68281 3.65625 9 3.65625Z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
