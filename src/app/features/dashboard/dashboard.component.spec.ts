import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { EmployeeService } from '../../core/services/employee.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { Employee } from '../../core/models/employee.models';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockEmployeeService: jasmine.SpyObj<EmployeeService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockRoute: jasmine.SpyObj<ActivatedRoute>;

  beforeEach(() => {
    mockEmployeeService = jasmine.createSpyObj('EmployeeService', ['getEmployees', 'getPerformance']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRoute = jasmine.createSpyObj('ActivatedRoute', [], { snapshot: { url: [] } });

    TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      providers: [
        { provide: EmployeeService, useValue: mockEmployeeService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockRoute }
      ],
      schemas: [NO_ERRORS_SCHEMA] // To ignore unrecognized elements (like <app-settings>)
    });

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize employees and load performance of the first employee', () => {
    const mockEmployees: Employee[] = [
      { id: 1, name: 'John Doe', role: 'Developer', department: 'IT' },
      { id: 2, name: 'Jane Smith', role: 'Designer', department: 'UI/UX' }
    ];

    const mockPerformance = [
      { month: 'Jan', score: 80 },
      { month: 'Feb', score: 85 }
    ];

    mockEmployeeService.getEmployees.and.returnValue(of(mockEmployees));
    mockEmployeeService.getPerformance.and.returnValue(of(mockPerformance));

    component.ngOnInit();

    expect(mockEmployeeService.getEmployees).toHaveBeenCalled();
    expect(component.employees.length).toBe(2);
    expect(component.selectedEmployee).toEqual(mockEmployees[0]);
    expect(component.selectedPerformance).toEqual(mockPerformance);
  });

  it('should toggle settings', () => {
    expect(component.showSettings).toBeFalse();
    component.toggleSettings();
    expect(component.showSettings).toBeTrue();
    component.toggleSettings();
    expect(component.showSettings).toBeFalse();
  });

  it('should navigate to reports', () => {
    component.navigateToReports();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/reports']);
  });

  it('should navigate to add employee', () => {
    component.navigateToAddEmployee();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['add-employee'], { relativeTo: mockRoute });
  });

  it('should change chart type when onChartTypeChanged is called with a valid type', () => {
    component.onChartTypeChanged('bar');
    expect(component.chartType).toBe('bar');
    component.onChartTypeChanged('pie');
    expect(component.chartType).toBe('pie');
  });

  it('should not change chart type if invalid type is provided', () => {
    component.onChartTypeChanged('invalid');
    expect(component.chartType).toBe('line'); // Default value
  });

  it('should enable dark mode', () => {
    spyOn(document.body.classList, 'add');
    component.onDarkModeChanged(true);
    expect(document.body.classList.add).toHaveBeenCalledWith('dark-mode');
  });

  it('should disable dark mode', () => {
    spyOn(document.body.classList, 'remove');
    component.onDarkModeChanged(false);
    expect(document.body.classList.remove).toHaveBeenCalledWith('dark-mode');
  });

  it('should view performance of selected employee', () => {
    const mockEmployee: Employee = { id: 1, name: 'John Doe', role: 'Developer', department: 'IT' };
    const mockPerformance = [{ month: 'Jan', score: 80 }, { month: 'Feb', score: 85 }];
    mockEmployeeService.getPerformance.and.returnValue(of(mockPerformance));

    component.viewPerformance(mockEmployee);

    expect(component.selectedEmployee).toBe(mockEmployee);
    expect(component.selectedPerformance).toEqual(mockPerformance);
    expect(mockEmployeeService.getPerformance).toHaveBeenCalledWith(mockEmployee.id);
  });
});
