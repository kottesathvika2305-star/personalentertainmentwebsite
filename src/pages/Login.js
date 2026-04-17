import "./Auth.css";

function Login() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Welcome Back 👋</h2>
        <p>Login to continue</p>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button className="auth-btn">Login</button>

        <p className="switch-text">
          Don’t have an account? <span>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;