package bklm.bista.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import bklm.bista.model.Employee;

public interface IEmployeeRepository extends JpaRepository<Employee, Long> {

}
