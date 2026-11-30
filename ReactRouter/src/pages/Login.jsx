import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    navigate("/dashboard");
  };

  return (
    <div>
      <h2>Employee Login</h2>

      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;