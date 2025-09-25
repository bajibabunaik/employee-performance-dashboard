
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Employee, PerformanceData } from '../models/employee.models';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [
    { id: 1, name: 'John Doe', role: 'Developer', department: 'IT' },
    { id: 2, name: 'Jane Smith', role: 'Designer', department: 'UI/UX' },
  ];

  private performance: { [key: number]: PerformanceData[] } = {
    1: [{ month: 'Jan', score: 80 }, { month: 'Feb', score: 85 }],
    2: [{ month: 'Jan', score: 90 }, { month: 'Feb', score: 88 }]
  };

  // Simulate network latency
  private simulate<T>(data: T, ms = 300) {
    return of(data).pipe(delay(ms));
  }

  getEmployees(): Observable<Employee[]> {
    return this.simulate([...this.employees]);
  }

  getPerformance(employeeId: number): Observable<PerformanceData[]> {
    const data = this.performance[employeeId] || [];
    return this.simulate([...data]);
  }

  addEmployee(emp: Employee): Observable<Employee> {
    // simulate possible failure if name exists to test error handling in tests
    const exists = this.employees.some(e => e.name.toLowerCase() === emp.name.toLowerCase());
    if (exists) {
      return throwError(() => new Error('Employee with same name already exists')).pipe(delay(300));
    }

    // simulate ID assignment and persistence
    const id = Math.max(0, ...this.employees.map(x => x.id)) + 1;
    const newEmp = { ...emp, id };
    this.employees.push(newEmp);
    // default performance record
    this.performance[id] = [{ month: 'Mar', score: emp['performanceScore'] ?? 0 }].filter(Boolean);
    return this.simulate(newEmp, 300);
  }

  updateEmployee(emp: Employee): Observable<Employee> {
    const idx = this.employees.findIndex(e => e.id === emp.id);
    if (idx === -1) {
      return throwError(() => new Error('Not found')).pipe(delay(200));
    }
    this.employees[idx] = { ...emp };
    return this.simulate(this.employees[idx], 200);
  }
}
