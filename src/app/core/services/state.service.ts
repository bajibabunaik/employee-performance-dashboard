import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Employee } from '../models/employee.models';

@Injectable({ providedIn: 'root' })
export class StateService {
  private _employees$ = new BehaviorSubject<Employee[]>(this.loadEmployees());
  readonly employees$ = this._employees$.asObservable();

  // Angular Signal to be consumed by standalone components / templates
  employeesSignal = signal<Employee[]>(this.loadEmployees());

  constructor() {}

  // Load employees from localStorage
  private loadEmployees(): Employee[] {
    const storedEmployees = localStorage.getItem('employees');
    return storedEmployees ? JSON.parse(storedEmployees) : [];
  }

  // Store employees in localStorage
  private saveEmployees(employees: Employee[]): void {
    localStorage.setItem('employees', JSON.stringify(employees));
  }

  // Set employees and update BehaviorSubject and Signal
  setEmployees(list: Employee[]): void {
    this._employees$.next(list);
    this.employeesSignal.set(list);
    this.saveEmployees(list); // Save to localStorage
  }

  // Add a new employee and update the state
  addEmployee(emp: Employee): void {
    const current = this._employees$.getValue();
    const updated = [...current, emp];
    this.setEmployees(updated);
  }
}
