"use client";

import { useRouter } from "next/navigation";
import { signInWithGoogle } from "../utils/googleAuth";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      await signInWithGoogle();
      router.push("/dashboard");
    } catch (error) {
      alert("Google sign-in failed");
      setIsLoading(false);
    }
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .fade-in {
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }

        .btn-google {
          transition: all 0.2s ease;
        }

        .btn-google:hover:not(:disabled) {
          background: #f8f9fa;
          border-color: #dadce0;
        }

        .btn-google:active:not(:disabled) {
          background: #f1f3f4;
        }

        .spinner {
          border: 2px solid #e8eaed;
          border-top-color: #1f1f1f;
          border-radius: 50%;
          width: 16px;
          height: 16px;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          padding: '24px',
        }}
      >
        <div
          className="fade-in"
          style={{
            width: '100%',
            maxWidth: '400px',
            textAlign: 'center',
          }}
        >
          {/* Logo */}
          <div style={{ marginBottom: '48px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                margin: '0 auto 16px',
                background: '#000000',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h1
              style={{
                fontSize: '24px',
                fontWeight: '600',
                color: '#1f1f1f',
                marginBottom: '8px',
                letterSpacing: '-0.01em',
              }}
            >
              TaskFlow
            </h1>
            <p
              style={{
                fontSize: '14px',
                color: '#5f6368',
                lineHeight: '1.5',
              }}
            >
              Simple task management
            </p>
          </div>

          {/* Sign In Card */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e8eaed',
              borderRadius: '8px',
              padding: '40px 32px',
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1f1f1f',
                marginBottom: '8px',
              }}
            >
              Sign in
            </h2>
            <p
              style={{
                fontSize: '14px',
                color: '#5f6368',
                marginBottom: '32px',
              }}
            >
              to continue to TaskFlow
            </p>

            {/* Google Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="btn-google"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: '#ffffff',
                border: '1px solid #dadce0',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                color: '#1f1f1f',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.6 : 1,
              }}
            >
              {isLoading ? (
                <div className="spinner" />
              ) : (
                <img
                  src="https://developers.google.com/identity/images/g-logo.png"
                  alt="Google"
                  style={{ width: '18px', height: '18px' }}
                />
              )}
              <span>{isLoading ? 'Signing in...' : 'Continue with Google'}</span>
            </button>
          </div>

          {/* Footer */}
          <p
            style={{
              marginTop: '24px',
              fontSize: '12px',
              color: '#80868b',
              lineHeight: '1.5',
            }}
          >
            By continuing, you agree to our{' '}
            <a
              href="#"
              style={{
                color: '#1f1f1f',
                textDecoration: 'none',
              }}
            >
              Terms
            </a>{' '}
            and{' '}
            <a
              href="#"
              style={{
                color: '#1f1f1f',
                textDecoration: 'none',
              }}
            >
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </>
  );
}