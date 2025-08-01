import React from "react";

const Login = () => {
  return (
    <div className="login-container">
      <h2>Login / Signup</h2>
      <form>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <button type="submit">Continue</button>
      </form>
    </div>
  );
};

export default Login;
