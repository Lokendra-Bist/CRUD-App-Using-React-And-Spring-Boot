package bklm.bista.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import bklm.bista.exception.ResourceNotFoundException;
import bklm.bista.model.Employee;
import bklm.bista.repository.IEmployeeRepository;

@CrossOrigin()
@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {
	
	@Autowired
	private IEmployeeRepository repo;
	
	@GetMapping
	public List<Employee> getAllEmployees() {
		return repo.findAll();
	}
	
	@PostMapping
	public Employee registerEmployee(@RequestBody Employee employee) {
		return repo.save(employee);
	}
	
	@GetMapping("{id}")
	public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
		Employee employee = repo.findById(id).
				orElseThrow(() -> new ResourceNotFoundException("Employee Not Exist By ID: " + id));
		return ResponseEntity.ok(employee);
	}
	
	@PutMapping("{id}")
	public ResponseEntity<Employee> updateEmployee(@PathVariable Long id, @RequestBody Employee employeeDetails) {
		Employee updateEmployee = repo.findById(id).
				orElseThrow(() -> new ResourceNotFoundException("Employee Not Exist By ID: " + id));
		
		updateEmployee.setFirstName(employeeDetails.getFirstName());
		updateEmployee.setLastName(employeeDetails.getLastName());
		updateEmployee.setEmailId(employeeDetails.getEmailId());
		
		repo.save(updateEmployee);
		
		return ResponseEntity.ok(updateEmployee);
	}
	
	@DeleteMapping("{id}")
	public ResponseEntity<String> deleteEmployee(@PathVariable Long id) {
	    Employee employee = repo.findById(id)
	            .orElseThrow(() -> new ResourceNotFoundException("Employee Not Exist By ID: " + id));
	    
	    repo.delete(employee);
	    
	    return ResponseEntity.ok("Employee with ID " + id + " deleted successfully!");
	}
	
}
