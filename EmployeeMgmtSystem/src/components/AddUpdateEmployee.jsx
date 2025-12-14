import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmployeeService } from "../services/EmployeeService";

export const AddUpdateEmployee = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const { id } = useParams();

  const navigate = useNavigate();

  const saveUpdateEmployee = (e) => {
    e.preventDefault();

    const employee = { firstName, lastName, emailId };

    if (id) {
      EmployeeService.updateEmployee(id, employee)
        .then((response) => {
          alert("Employee updated successfully", response.data);
          navigate("/employees");
        })
        .catch((error) => {
          console.error("Error updating employee:", error);
        });
    } else {
      EmployeeService.registerEmployee(employee)
        .then((response) => {
          alert("Employee added successfully!");
          console.log("Employee added successfully:", response);
          // After saving employee → redirect to list page
          navigate("/employees");
        })
        .catch((error) => {
          console.error("Error registering employee:", error);
        });
    }
  };

  useEffect(() => {
    if (id) {
      EmployeeService.getEmployeeById(id)
        .then((res) => {
          setFirstName(res.firstName);
          setLastName(res.lastName);
          setEmailId(res.emailId);
        })
        .catch((error) => {
          console.error("Error fetching employee:", error);
        });
    }
  }, [id]);

  const title = () => {
    if (id) return <h2 className="text-center">Update Employee</h2>;
    else return <h2 className="text-center">Add Employee</h2>;
  };

  return (
    <div>
      <br />
      <br />
      <div className="container">
        <div className="row">
          <div className="card col-md-6 offset-md-3 offset-md-3">
            {title()}
            <div className="card-body">
              <form onSubmit={(e) => saveUpdateEmployee(e)}>
                <div className="form-group mb-2">
                  <label className="form-label">First Name:</label>
                  <input
                    type="text"
                    placeholder="Enter First Name"
                    name="firstName"
                    className="form-control"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>

                <div className="form-group mb-2">
                  <label className="form-label">Last Name:</label>
                  <input
                    type="text"
                    placeholder="Enter Last Name"
                    name="lastName"
                    className="form-control"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>

                <div className="form-group mb-2">
                  <label className="form-label">Email:</label>
                  <input
                    type="email"
                    placeholder="Enter Email ID"
                    name="emailId"
                    className="form-control"
                    value={emailId}
                    onChange={(e) => setEmailId(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-success">
                  Submit
                </button>
                <Link to="/employees" className="btn btn-danger">
                  Cancel
                </Link>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
