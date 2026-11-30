import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "./Login.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function Login() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const trimmedValue = identifier.trim();

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usernameOrEmail: trimmedValue,
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Invalid username/email or password");
      }

      if (data.accessToken) {
        localStorage.setItem("accessToken", data.accessToken);
      }
      if (data.username) {
        localStorage.setItem("username", data.username);
      }
      if (data.role) {
        localStorage.setItem("role", data.role);
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to sign in. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-brand-panel">
        <div>
          <span className="login-brand-kicker">
            <i />
            CONNECT · CREATE · CONTRIBUTE
          </span>

          <h1>
            Where ideas
            <br />
            <span>meet innovation.</span>
          </h1>

          <p>
            Your community. Your creativity. Your next big opportunity. Sign in
            and continue your BBN journey.
          </p>
        </div>

        <div className="login-orbit-mark" aria-hidden="true">
          <span className="login-orbit-ring login-orbit-one" />
          <span className="login-orbit-ring login-orbit-two" />
          <div className="login-orbit-core">
            <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
          </div>
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-card">
          <span className="login-eyebrow">WELCOME BACK</span>
          <h2>Sign in to BBN</h2>
          <p className="login-subtitle">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field">
              <label htmlFor="identifier">Email / Student ID</label>
              <input
                id="identifier"
                type="text"
                placeholder="Enter your email or student ID"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setError("");
                }}
                required
              />
            </div>

            <div className="login-field">
              <div className="login-label-row">
                <label htmlFor="password">Password</label>
                <Link to="/forgot-password" className="login-forgot">
                  Forgot password?
                </Link>
              </div>

              <div className="login-password-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="status" aria-live="polite">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Signing In..." : "Sign In →"}
            </button>
          </form>

          <p className="login-footer-text">
            New to BBN? <Link to="/register">Join the community</Link>
          </p>

          <Link to="/" className="login-back-link">
            ← Back to homepage
          </Link>
        </div>
      </section>
    </div>
  );
}