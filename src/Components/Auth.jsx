import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import "../Index.css";

function Auth({ onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.includes("@")) {
      alert("Enter a valid email address");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (!isLogin) {
      if (!form.name.trim()) {
        alert("Please enter your name");
        return;
      }

      const user = {
        name: form.name,
        email: form.email,
        password: form.password,
      };

      localStorage.setItem("instamartUser", JSON.stringify(user));

      alert("Registration successful!");
      setIsLogin(true);
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("instamartUser") || "null"
    );

    if (
      savedUser &&
      savedUser.email === form.email &&
      savedUser.password === form.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login successful!");
      onClose();
    } else {
      alert("Invalid email or password. Please register first.");
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-container">

        <button className="auth-close" onClick={onClose}>
          <X />
        </button>

        <div className="auth-logo">
          <span>i</span>
          <h2>insta<span>mart</span></h2>
        </div>

        <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

        <p className="auth-subtitle">
          {isLogin
            ? "Login to continue shopping"
            : "Join Instamart and start shopping"}
        </p>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          <button className="auth-submit" type="submit">
            {isLogin ? "Login" : "Create Account"}
          </button>

        </form>

        <div className="auth-switch">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Auth;