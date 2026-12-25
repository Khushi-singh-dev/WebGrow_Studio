
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

import { auth } from "../firebaseAuth";

import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck
} from "lucide-react";

import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Email and Password Login
  const handleLogin = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      void navigate("/admin", { replace: true });

    } catch (error) {
      console.error("Email login error:", error.code);

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setError("Invalid email or password.");
      } else if (error.code === "auth/too-many-requests") {
        setError("Too many attempts. Please try again later.");
      } else {
        setError("Login failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      void navigate("/admin", { replace: true });

    } catch (error) {
      console.error("Google login error:", error.code);

      if (error.code === "auth/popup-closed-by-user") {
        setError("Google login was cancelled.");
      } else if (error.code === "auth/popup-blocked") {
        setError("Popup blocked. Please allow popups and try again.");
      } else {
        setError("Google login failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">

      <div className="admin-login-card">

        {/* Logo */}

        <div className="admin-login-header">

          <div className="admin-login-icon">
            <LockKeyhole size={30} />
          </div>

          <span className="admin-login-tag">
            WEBGROW STUDIO
          </span>

          <h2>Admin Login</h2>

          <p>
            Welcome back! Sign in to access
            your administration dashboard.
          </p>

        </div>

        {/* Login Form */}

        <form
          className="admin-login-form"
          onSubmit={(event) => {
            void handleLogin(event);
          }}
        >

          {/* Email */}

          <div className="admin-field">

            <label htmlFor="admin-email">
              Email Address
            </label>

            <div className="admin-input-group">
              <Mail size={19} />

              <input
                id="admin-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
                disabled={loading}
              />
            </div>

          </div>

          {/* Password */}

          <div className="admin-field">

            <label htmlFor="admin-password">
              Password
            </label>

            <div className="admin-input-group">
              <LockKeyhole size={19} />

              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => {
                  setShowPassword((previous) => !previous);
                }}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                disabled={loading}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

          </div>

          {/* Error Message */}

          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}

          {/* Email Login */}

          <button
            type="submit"
            className="admin-login-btn"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Sign In"}
          </button>

          {/* Divider */}

          <div className="login-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          {/* Google Login */}

          <button
            type="button"
            className="google-login-btn"
            onClick={() => {
              void handleGoogleLogin();
            }}
            disabled={loading}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt=""
            />

            Continue with Google
          </button>

        </form>

        {/* Security Note */}

        <div className="admin-security-note">
          <ShieldCheck size={17} />

          <span>
            Secure access to the admin dashboard
          </span>
        </div>

        <div className="admin-login-footer">
          © {new Date().getFullYear()} WebGrow Studio
        </div>

      </div>

    </main>
  );
}

export default AdminLogin;
