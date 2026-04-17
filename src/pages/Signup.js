import "./Auth.css";

function Signup() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account 🚀</h2>
        <p>Join us to explore movies</p>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button className="auth-btn">Sign Up</button>

        <p className="switch-text">
          Already have an account? <span>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;