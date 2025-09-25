import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeCardComponent } from './employee-card.component';
import { Employee } from '../../../core/models/employee.models';

describe('EmployeeCardComponent', () => {
  let component: EmployeeCardComponent;
  let fixture: ComponentFixture<EmployeeCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmployeeCardComponent]
    });
    fixture = TestBed.createComponent(EmployeeCardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should accept an employee input and render the employee data', () => {
    const employee: Employee = {
      id: 1,
      name: 'John Doe',
      role: 'Developer',
      department: 'IT'
    };

    // Set the input property
    component.employee = employee;

    // Trigger change detection
    fixture.detectChanges();

    // Verify the employee data is correctly passed to the component
    expect(component.employee).toEqual(employee);

    // Check if the template reflects the employee data (Assuming the template displays employee name and role)
    const nameElement = fixture.nativeElement.querySelector('.employee-name');
    const roleElement = fixture.nativeElement.querySelector('.employee-role');

    expect(nameElement.textContent).toContain(employee.name);
    expect(roleElement.textContent).toContain(employee.role);
  });
});
