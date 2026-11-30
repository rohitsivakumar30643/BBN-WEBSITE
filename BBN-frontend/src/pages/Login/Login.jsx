import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react";
import { loginUser } from "../service/authService";
import "./Login.css";

function getDashboardPath(role) {
  const normalized = String(role || "").toUpperCase();
  if (normalized === "ADMIN") return "/admin";
  if (
    ["TEAM_LEAD", "VICE_PRESIDENT", "PRESIDENT", "WING"].includes(normalized)
  ) {
    return "/wing";
  }
  return "/dashboard";
}

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const data = await loginUser({
        usernameOrEmail: email.trim(),
        password,
      });

      if (data.accessToken) {
        localStorage.setItem("token", String(data.accessToken));
      }
      if (data.username) {
        localStorage.setItem("username", String(data.username));
      }
      if (data.role) {
        localStorage.setItem("role", String(data.role));
      }

      navigate(getDashboardPath(data.role), { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid credentials. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bbn-login-page">
      <section className="bbn-login-visual">
        <Link to="/" className="bbn-login-brand">
          <span className="bbn-login-logo">BB</span>
          <span>
            Broad Band
            <small>NETWORKS</small>
          </span>
        </Link>

        <div className="bbn-login-message">
          <span className="bbn-login-tag">
            <Sparkles size={15} /> CONNECT · CREATE · CONTRIBUTE
          </span>

          <h1>
            Where ideas
            <br />
            meet <span>innovation.</span>
          </h1>

          <p>
            Your community. Your creativity. Your next big opportunity.
            Sign in and continue your BBN journey.
          </p>

          <div className="bbn-login-decoration">
            <div className="bbn-orbit orbit-one" />
            <div className="bbn-orbit orbit-two" />
            <div className="bbn-orbit orbit-three" />
            <div className="bbn-orbit-core">BBN</div>
          </div>
        </div>

        <p className="bbn-login-footer">
          BROAD BAND NETWORKS · STUDENT COMMUNITY
        </p>
      </section>

      <section className="bbn-login-form-section">
        <div className="bbn-login-form-wrap">
          <Link to="/" className="bbn-mobile-brand">
            <span className="bbn-login-logo">BB</span>
            Broad Band Networks
          </Link>

          <span className="bbn-form-eyebrow">WELCOME BACK</span>
          <h2>Sign in to BBN</h2>
          <p className="bbn-form-description">
            Enter your details to access your account.
          </p>

          <div className="bbn-role-selector">
            <button
              type="button"
              className={role === "student" ? "selected" : ""}
              onClick={() => {
                setRole("student");
                setError("");
              }}
            >
              Student
            </button>

            <button
              type="button"
              className={role === "admin" ? "selected" : ""}
              onClick={() => {
                setRole("admin");
                setError("");
              }}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleLogin}>
            <label htmlFor="bbn-email">
              {role === "student" ? "Email / Student ID" : "Admin Email"}
            </label>

            <input
              id="bbn-email"
              type={role === "student" ? "text" : "email"}
              placeholder={
                role === "student"
                  ? "Enter your email or student ID"
                  : "Enter your admin email"
              }
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
            />

            <div className="bbn-password-heading">
              <label htmlFor="bbn-password">Password</label>
              <a href="mailto:bbn-support@example.com?subject=Password%20Reset">
                Forgot password?
              </a>
            </div>

            <div className="bbn-password-field">
              <input
                id="bbn-password"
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
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {error && (
              <div className="bbn-login-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="bbn-login-submit"
              disabled={submitting}
            >
              {submitting ? "Signing In..." : "Sign In"} <ArrowRight size={18} />
            </button>
          </form>

          <div className="bbn-login-divider">
            <span>YOUR COMMUNITY AWAITS</span>
          </div>

          <p className="bbn-login-bottom">
            New to BBN? <Link to="/register">Join the community</Link>
          </p>

          <Link to="/" className="bbn-back-home">
            ← Back to homepage
          </Link>
        </div>
      </section>
    </main>
  );
}