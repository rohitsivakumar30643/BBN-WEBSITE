import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { registerUser } from "../service/authService";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    studentId: "",
    email: "",
    phoneNumber: "",
    department: "",
    year: "",
    wing: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanFirstName = formData.firstName.trim();
    const cleanLastName = formData.lastName.trim();
    if (!cleanFirstName || !cleanLastName) {
      setError("Please enter both first name and last name.");
      return;
    }

    const cleanPhone = formData.phoneNumber.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const cleanId = formData.studentId.trim();

    setSubmitting(true);
    try {
      await registerUser({
        firstName: cleanFirstName,
        lastName: cleanLastName,
        username: cleanId,
        idNo: cleanId,
        email: formData.email.trim(),
        phoneNumber: cleanPhone,
        password: formData.password,
      });

      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="register-page">
      {/* LEFT BRANDING SECTION */}
      <section className="register-brand">
        <Link to="/" className="register-brand-logo">
          <div className="register-logo-icon">
            <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
          </div>

          <div className="register-logo-text">
            <strong>Broad Band</strong>
            <span>NETWORKS</span>
          </div>
        </Link>

        <div className="register-brand-content">
          <span className="register-eyebrow">
            <Sparkles size={15} />
            CONNECT · CREATE · CONTRIBUTE
          </span>

          <h1>
            Your ideas deserve
            <br />
            a place to <span>grow.</span>
          </h1>

          <p>
            Join a community of creators, innovators, and problem-solvers.
            Discover your interests, connect with people, and build something
            meaningful with BBN.
          </p>

          <div className="register-orbit">
            <div className="register-orbit-ring register-ring-one" />
            <div className="register-orbit-ring register-ring-two" />
            <div className="register-orbit-ring register-ring-three" />

            <div className="register-orbit-center">
              <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
            </div>
          </div>
        </div>

        <div className="register-brand-footer">
          YOUR COMMUNITY. YOUR CREATIVITY. YOUR FUTURE.
        </div>
      </section>

      {/* RIGHT REGISTRATION FORM */}
      <section className="register-form-section">
        <div className="register-form-container">
          <div className="register-mobile-logo">
            <div className="register-logo-icon">
              <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
            </div>

            <div className="register-logo-text">
              <strong>Broad Band</strong>
              <span>NETWORKS</span>
            </div>
          </div>

          <div className="register-heading">
            <span className="register-form-eyebrow">
              YOUR JOURNEY STARTS HERE
            </span>

            <h2>REGISTER COMPONENT TEST</h2>

            <p>Join BBN and become part of the community.</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">
            {/* FIRST NAME AND LAST NAME */}
            <div className="register-field-row">
              <div className="register-field">
                <label htmlFor="firstName">First Name</label>

                <div className="register-input-wrapper">
                  <UserRound size={18} />

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>

              <div className="register-field">
                <label htmlFor="lastName">Last Name</label>

                <div className="register-input-wrapper">
                  <UserRound size={18} />

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>
            </div>

            {/* STUDENT ID */}
            <div className="register-field">
              <label htmlFor="studentId">Student ID</label>

              <div className="register-input-wrapper">
                <GraduationCap size={18} />

                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  placeholder="Enter your student ID"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="register-field">
              <label htmlFor="email">Personal Email</label>

              <div className="register-input-wrapper">
                <Mail size={18} />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your personal email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* MOBILE NUMBER */}
            <div className="register-field">
              <label htmlFor="phoneNumber">Mobile Number</label>

              <div className="register-input-wrapper">
                <Phone size={18} />

                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Enter your 10-digit mobile number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                />
              </div>
            </div>

            {/* DEPARTMENT AND YEAR */}
            <div className="register-field-row">
              <div className="register-field">
                <label htmlFor="department">Department</label>

                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select branch</option>
                  <option value="CSE">CSE</option>
                  <option value="ECE">ECE</option>
                  <option value="EEE">EEE</option>
                  <option value="IT">IT</option>
                  <option value="MECH">Mechanical</option>
                  <option value="CIVIL">Civil</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

              <div className="register-field">
                <label htmlFor="year">Year of Study</label>

                <select
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            </div>

            {/* WING */}
            <div className="register-field">
              <label htmlFor="wing">Choose Your Wing</label>

              <select
                id="wing"
                name="wing"
                value={formData.wing}
                onChange={handleChange}
                required
              >
                <option value="">Select a BBN wing</option>
                <option value="tech">Technical Wing</option>
                <option value="designing">Designing Wing</option>
                <option value="digital-media">Digital Media Wing</option>
                <option value="prteam">PR Team</option>
                <option value="social-media">Social Media Wing</option>
              </select>

              <small className="register-field-hint">
                You can explore your interests through your selected wing.
              </small>
            </div>

            {/* PASSWORD */}
            <div className="register-field">
              <label htmlFor="password">Password</label>

              <div className="register-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm Password</label>

              <div className="register-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="register-message"
                role="status"
                aria-live="polite"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="register-submit"
              disabled={submitting}
            >
              {submitting ? "Creating Account..." : "Create Account"}
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="register-login-link">
            Already part of BBN? <Link to="/login">Sign in</Link>
          </div>

          <Link to="/" className="register-back-link">
            ← Back to homepage
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Register;