
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

export default function Login() {
  const [isLogin, setIsLogin] = useState(false);
  const [logoAnimating, setLogoAnimating] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

      const payload = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    if (!isLogin) {
      payload.name = formData.get("name");
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/auth/${isLogin ? "login" : "register"}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

window.localStorage.setItem("token", data.token);
window.localStorage.setItem("user", JSON.stringify(data.user));

navigate("/", { replace: true });

      alert(data.message || (isLogin
        ? "Login successful!"
        : "Account created successfully!"));

      console.log("Authenticated user:", data.user);

    } catch (error) {
      console.error(error);
      alert(error.message || "Unable to connect to server!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <section className="welcome-panel">
          <div className="welcome-content">

            <button
              type="button"
              className={`logo-button ${logoAnimating ? "logo-animate" : ""}`}
              onClick={() => setLogoAnimating(true)}
              onAnimationEnd={() => setLogoAnimating(false)}
              aria-label="Appversal home"
            >
              <img
                src="https://appversal.com/images/appversal-logo.webp"
                alt="Appversal Logo"
              />
            </button>

            <h1>
              Welcome To
              <br />
              Appversal
            </h1>

            <p>
              {isLogin
                ? "Sign in with Email & Password"
                : "Create your account and get started"}
            </p>

            <button
              type="button"
              className="switch-btn"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "SIGN UP" : "SIGN IN"}
            </button>
          </div>

          <div className="welcome-footer">
            <span>© 2026 Appversal</span>
            <span>Simple. Smart. Secure.</span>
          </div>
        </section>

        <section className="form-panel">
          <div className="form-content">

            <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>

            <p className="form-subtitle">
              {isLogin
                ? "Enter your details to sign in"
                : "Register with your email"}
            </p>

            <form onSubmit={handleSubmit}>

              {!isLogin && (
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  autoComplete="name"
                  required
                />
              )}

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                autoComplete="email"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                required
                minLength={6}
              />

              {isLogin && (
                <a href="#forgot" className="forgot-link">
                  Forgot password?
                </a>
              )}

              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading
                  ? "PLEASE WAIT..."
                  : isLogin
                    ? "SIGN IN"
                    : "SIGN UP"}
              </button>

            </form>

            <p className="mobile-switch">
              {isLogin
                ? "Don't have an account?"
                : "Already registered?"}

              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </p>

          </div>
        </section>

      </div>
    </div>
  );
}
