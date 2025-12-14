import axios from "axios";

const EMPLOYEE_BASE_REST_API_URL = "http://localhost:2058/api/v1/employees";

export const EmployeeService = {
  getAllEmployees: async () => {
    try {
      const response = await axios.get(EMPLOYEE_BASE_REST_API_URL);
      return response.data;
    } catch (error) {
      console.error("Error fetching employees:", error);
      throw error;
    }
  },

  registerEmployee: async (employee) => {
    try {
      const response = await axios.post(EMPLOYEE_BASE_REST_API_URL, employee);
      return response.data;
    } catch (error) {
      console.error("Error creating employee:", error);
      throw error;
    }
  },

  getEmployeeById: async (employeeId) => {
    try {
      const response = await axios.get(
        `${EMPLOYEE_BASE_REST_API_URL}/${employeeId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching employee with ID ${employeeId}:`, error);
      throw error;
    }
  },

  updateEmployee: async (employeeId, employee) => {
    try {
      const response = await axios.put(
        `${EMPLOYEE_BASE_REST_API_URL}/${employeeId}`,
        employee
      );
      return response.data;
    } catch (error) {
      console.error(`Error updating employee with ID ${employeeId}:`, error);
      throw error;
    }
  },

  deleteEmployee: async (employeeId) => {
    try {
      const response = await axios.delete(
        `${EMPLOYEE_BASE_REST_API_URL}/${employeeId}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error deleting employee with ID ${employeeId}:`, error);
      throw error;
    }
  },
};
