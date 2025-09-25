import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { EmployeeService } from './employee.service';
import { Employee, PerformanceData } from '../models/employee.models';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Test getEmployees() method
  describe('getEmployees()', () => {
    it('should return a list of employees', (done) => {
      service.getEmployees().subscribe((employees) => {
        expect(employees.length).toBeGreaterThan(0);
        expect(employees[0].name).toBe('John Doe');
        done();
      });
    });
  });

  // Test getPerformance() method
  describe('getPerformance()', () => {
    it('should return performance data for a given employee', (done) => {
      service.getPerformance(1).subscribe((performance) => {
        expect(performance.length).toBeGreaterThan(0);
        expect(performance[0].month).toBe('Jan');
        done();
      });
    });

    it('should return an empty array if the employee has no performance data', (done) => {
      service.getPerformance(999).subscribe((performance) => {
        expect(performance.length).toBe(0);
        done();
      });
    });
  });

  // Test addEmployee() method
  describe('addEmployee()', () => {
    it('should add a new employee', (done) => {
      const newEmployee: Employee = { id: 0, name: 'Alice Brown', role: 'Manager', department: 'HR' };

      service.addEmployee(newEmployee).subscribe((addedEmployee) => {
        expect(addedEmployee.name).toBe('Alice Brown');
        expect(addedEmployee.id).toBeGreaterThan(0); 
        done();
      });
    });

    it('should return an error if employee with same name already exists', (done) => {
      const newEmployee: Employee = { id: 0, name: 'John Doe', role: 'Tester', department: 'QA' };

      service.addEmployee(newEmployee).subscribe({
        next: () => { },
        error: (error) => {
          expect(error.message).toBe('Employee with same name already exists');
          done();
        }
      });
    });
  });

  // Test updateEmployee() method
  describe('updateEmployee()', () => {
    it('should update an existing employee', (done) => {
      const updatedEmployee: Employee = { id: 1, name: 'John Doe', role: 'Lead Developer', department: 'IT' };

      service.updateEmployee(updatedEmployee).subscribe((employee) => {
        expect(employee.role).toBe('Lead Developer');
        done();
      });
    });

    it('should return an error if employee is not found', (done) => {
      const nonExistingEmployee: Employee = { id: 999, name: 'Non Existing', role: 'Intern', department: 'Marketing' };

      service.updateEmployee(nonExistingEmployee).subscribe({
        next: () => { },
        error: (error) => {
          expect(error.message).toBe('Not found');
          done();
        }
      });
    });
  });
});
