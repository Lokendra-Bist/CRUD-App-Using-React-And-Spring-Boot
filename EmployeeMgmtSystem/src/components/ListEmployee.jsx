import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { EmployeeService } from "../services/EmployeeService";
import { Link } from "react-router-dom";

export const ListEmployee = () => {
  const [employee, setEmployee] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await EmployeeService.getAllEmployees();
        setEmployee(data);
      } catch (error) {
        console.error("Failed to fetch employees:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  if (loading) {
    return <div>Loading Employees...</div>;
  }

  const deleteEmployee = (employeeId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      EmployeeService.deleteEmployee(employeeId)
        .then((msg) => {
          console.log(msg); // show message from backend
          // Update the UI by removing the deleted employee from the state
          setEmployee(employee.filter((emp) => emp.id !== employeeId));
        })
        .catch((error) => {
          console.error("Error deleting employee:", error);
          alert("Failed to delete employee");
        });
    }
  };

  return (
    <>
      <h2 className="text-center">List Of Employees</h2>
      <Link to="/add-employee" className="btn btn-primary mb-2">
        Add Employee
      </Link>
      <table className="table table-bordered table-striped">
        <thead>
          <th>Emp ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email ID</th>
          <th>Actions</th>
        </thead>

        <tbody>
          {employee.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.emailId}</td>
              <td>
                <Link className="btn btn-info" to={`/edit-employee/${emp.id}`}>
                  Edit
                </Link>
                <button
                  className="btn btn-danger"
                  style={{ marginLeft: "20px" }}
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
