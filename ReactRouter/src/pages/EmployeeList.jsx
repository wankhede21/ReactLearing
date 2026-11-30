import { Link } from "react-router-dom";

function EmployeeList() {
  const employees = [
    { id: 1, name: "Vaibhav", department: "IT" },
    { id: 2, name: "Rahul", department: "HR" },
    { id: 3, name: "Pooja", department: "Finance" }
  ];

  return (
    <div>
      <h2>Employee List</h2>

      {employees.map((emp) => (
        <div key={emp.id}>
          <p>
            {emp.name} - {emp.department}
          </p>

          <Link to={`/employees/${emp.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;