import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiFetch } from "../config/api";
import { useAuth } from "../context/AuthContext";

function AuthLayout({ title, subtitle, children, page }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <section className="auth-visual">
        <nav className="auth-nav">
          <Link to="/" className="auth-logo">
            <span className="logo-icon">⌂</span>
            <span>Handyman <b>Service</b></span>
          </Link>

          <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact Us</Link>
            {isAuthenticated ? (
              <>
                <Link to="/account">{user?.name || "Account"}</Link>
                <button type="button" className="auth-nav-button" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup">Signup</Link>
              </>
            )}
          </div>
        </nav>

        <div className="visual-content">
          <p className="visual-label">YOUR TRUSTED SERVICE PARTNER</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>

          <div className="service-points">
            <p>🔧 Professional Service</p>
            <p>🛡️ Trusted & Reliable</p>
            <p>⏰ Quality Work</p>
          </div>
        </div>

        <div className="visual-footer">
          BUILD <span>•</span> REPAIR <span>•</span> MAINTAIN
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-card">
          <Link to="/" className="mobile-logo">
            ⌂ Handyman <b>Service</b>
          </Link>

          <h2>{page}</h2>
          <p className="form-subtitle">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}

function PasswordInput({ placeholder, name, value, onChange }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-wrapper">
      <input
        type={showPassword ? "text" : "password"}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
      <button
        type="button"
        className="eye-button"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

function AuthMessage({ message, type }) {
  if (!message) return null;
  return <p className={`auth-message ${type || "error"}`}>{message}</p>;
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setMessage("");
    try {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      login(data.token, data.user);
      setMessageType("success");
      setMessage(data.message);
      navigate("/account");
    } catch (error) {
      setMessageType("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={<>Welcome <span>Back!</span></>}
      subtitle="Sign in to your account"
      page="Login"
    >
      <form onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label>Password</label>
        <PasswordInput
          placeholder="Enter your password"
          name="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <div className="form-options">
          <label className="remember">
            <input type="checkbox" /> Remember me
          </label>
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <AuthMessage message={message} type={messageType} />
        <button className="auth-button" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>

        <p className="switch-page">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match");
      return;
    }

    setLoading(true);
    setMessage("");
    try {
      const data = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password })
      });
      setMessageType("success");
      setMessage(data.message);
    } catch (error) {
      setMessageType("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={<>Join Our <span>Team!</span></>}
      subtitle="Create your account"
      page="Create Account"
    >
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label>Password</label>
        <PasswordInput
          placeholder="Create a password"
          name="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <label>Confirm Password</label>
        <PasswordInput
          placeholder="Confirm your password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />

        <AuthMessage message={message} type={messageType} />
        <button className="auth-button" type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="switch-page">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setMessage("");
    try {
      const data = await apiFetch("/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email })
      });
      setMessageType("success");
      setMessage(data.message);
    } catch (error) {
      setMessageType("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={<>Forgot <span>Password?</span></>}
      subtitle="Enter your email address"
      page="Reset Password"
    >
      <form onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <AuthMessage message={message} type={messageType} />
        <button className="auth-button" type="submit" disabled={loading}>
          {loading ? "Sending link..." : "Send Reset Link"}
        </button>

        <p className="switch-page">
          Remember your password? <Link to="/login">Back to Login</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(true);
  const [valid, setValid] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  useEffect(() => {
    let active = true;
    apiFetch("/api/auth/reset-password/validate", {
      method: "POST",
      body: JSON.stringify({ token })
    })
      .then((data) => {
        if (active) {
          setValid(true);
          setMessageType("success");
          setMessage(data.message);
        }
      })
      .catch((error) => {
        if (active) {
          setMessageType("error");
          setMessage(error.message);
        }
      })
      .finally(() => {
        if (active) setValidating(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    if (password !== confirmPassword) {
      setMessageType("error");
      setMessage("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setMessageType("error");
      setMessage("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    setMessage("");
    try {
      const data = await apiFetch("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password })
      });
      setMessageType("success");
      setMessage(data.message);
      setResetComplete(true);
    } catch (error) {
      setMessageType("error");
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={<>Create New <span>Password</span></>}
      subtitle="Enter and confirm your new password"
      page="Reset Password"
    >
      {validating ? (
        <p className="auth-message">Validating reset link...</p>
      ) : !valid ? (
        <AuthMessage message={message} type="error" />
      ) : resetComplete ? (
        <>
          <AuthMessage message={message} type="success" />
          <Link className="auth-button auth-link-button" to="/login">
            Back to Login
          </Link>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>New Password</label>
          <PasswordInput
            placeholder="Enter a new password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <label>Confirm Password</label>
          <PasswordInput
            placeholder="Confirm your new password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />

          <AuthMessage message={message} type={messageType} />
          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Resetting password..." : "Reset Password"}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}

export function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AuthLayout
      title={<>Your <span>Account</span></>}
      subtitle="Manage your Handyman account"
      page="Account"
    >
      <p><strong>Name:</strong> {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <button className="auth-button" type="button" onClick={handleLogout}>
        Logout
      </button>
    </AuthLayout>
  );
}
