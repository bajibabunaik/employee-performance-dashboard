import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeFormComponent } from './employee-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../../core/services/employee.service';
import { StateService } from '../../../core/services/state.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

describe('EmployeeFormComponent', () => {
  let component: EmployeeFormComponent;
  let fixture: ComponentFixture<EmployeeFormComponent>;
  let mockEmployeeService: jasmine.SpyObj<EmployeeService>;
  let mockStateService: jasmine.SpyObj<StateService>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(() => {
    mockEmployeeService = jasmine.createSpyObj('EmployeeService', ['addEmployee']);
    mockStateService = jasmine.createSpyObj('StateService', ['addEmployee']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, RouterTestingModule],
      declarations: [EmployeeFormComponent],
      providers: [
        { provide: EmployeeService, useValue: mockEmployeeService },
        { provide: StateService, useValue: mockStateService },
        { provide: Router, useValue: mockRouter },
      ]
    });

    fixture = TestBed.createComponent(EmployeeFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with default values and validators', () => {
    expect(component.form).toBeDefined();
    expect(component.form.controls['name'].valid).toBeFalse();
    expect(component.form.controls['role'].valid).toBeFalse();
    expect(component.form.controls['department'].valid).toBeFalse();
    expect(component.form.controls['performanceScore'].valid).toBeFalse();
  });

  it('should submit the form with valid data', () => {
    const employeeData = {
      name: 'Alice Brown',
      role: 'Manager',
      department: 'HR',
      performanceScore: 85
    };
    
    component.form.setValue(employeeData);

    // Simulate a successful response from the service
    mockEmployeeService.addEmployee.and.returnValue(of({ id: 1, ...employeeData }));

    const addEmployeeSpy = spyOn(mockStateService, 'addEmployee');

    component.submit();

    expect(mockEmployeeService.addEmployee).toHaveBeenCalledWith(jasmine.objectContaining(employeeData));
    expect(addEmployeeSpy).toHaveBeenCalled();
    expect(component.submitting).toBeFalse();
    expect(component.form.value.performanceScore).toBe(0);
    expect(window.alert).toHaveBeenCalledWith('Employee added successfully!');
  });

  it('should not submit the form if invalid', () => {
    // Invalid form (name is required but empty)
    component.form.controls['name'].setValue('');
    component.submit();

    expect(component.form.invalid).toBeTrue();
    expect(component.form.controls['name'].touched).toBeTrue();
    expect(component.form.controls['role'].touched).toBeTrue();
    expect(component.form.controls['department'].touched).toBeTrue();
    expect(component.form.controls['performanceScore'].touched).toBeTrue();
  });

  it('should handle errors when adding an employee', () => {
    const employeeData = {
      name: 'Alice Brown',
      role: 'Manager',
      department: 'HR',
      performanceScore: 85
    };
    
    component.form.setValue(employeeData);

    // Simulate an error response from the service
    mockEmployeeService.addEmployee.and.returnValue(throwError(() => new Error('Failed to add employee')));

    component.submit();

    expect(component.submitting).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('Failed to add employee: Failed to add employee');
  });

  it('should navigate to the dashboard when cancel is clicked', () => {
    component.cancel();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
  });

  // Mocking window.alert for testing purposes
  beforeEach(() => {
    spyOn(window, 'alert');
  });
});
