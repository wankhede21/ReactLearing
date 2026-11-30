import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div>
      <h2>Employee Dashboard</h2>

      <nav>
        <Link to="/employees">Employee List</Link>
        {" | "}
        <Link to="/add-employee">Add Employee</Link>
      </nav>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;