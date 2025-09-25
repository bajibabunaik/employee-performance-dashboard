import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee, PerformanceData } from '../../core/models/employee.models';
import { ChartType } from 'chart.js';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
  
})
export class DashboardComponent implements OnInit {
    showWelcome = true;

    showSettings = false;
     toggleSettings() {
    this.showSettings = !this.showSettings;
  }
   navigateToReports() {
    this.router.navigate(['/reports']);
  }
 navigateToAddEmployee() {
  this.router.navigate(['add-employee'], { relativeTo: this.route });
}
    chartType: 'line' | 'bar' | 'pie' = 'line';
  

  employees: Employee[] = [];
  selectedPerformance: PerformanceData[] = [];
  selectedEmployee?: Employee;

  // chartType: ChartType = 'bar';
  darkMode: boolean = false;    

  constructor(private service: EmployeeService,  private router: Router,  private route: ActivatedRoute) { }

  ngOnInit(): void {
    
    this.service.getEmployees().subscribe(res => {
      this.employees = res;

      // Auto-load first employee performance
      if (this.employees.length > 0) {
        this.viewPerformance(this.employees[0]);
      }
    });

    // Apply dark mode if enabled at start
    this.applyDarkMode(this.darkMode);
    
  }

  //  From <app-settings>: Chart type change
  onChartTypeChanged(newType: string) {
    // Optionally validate the incoming event before assigning
    if (['line', 'bar', 'pie'].includes(newType)) {
      this.chartType = newType as 'line' | 'bar' | 'pie';
    } else {
      // fallback or ignore invalid types
      this.chartType = 'line';
    }
  }

  //  From <app-settings>: Dark mode toggle
  onDarkModeChanged(enabled: boolean) {
    this.darkMode = enabled;
    this.applyDarkMode(enabled);
  }

  // Applies/removes dark-mode class to body
  private applyDarkMode(enabled: boolean) {
    if (enabled) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  // When user clicks an employee card
  viewPerformance(employee: Employee) {
    this.selectedEmployee = employee;
    this.service.getPerformance(employee.id)
      .subscribe(res => this.selectedPerformance = res);
  }
  addEmployee(newEmployee: Employee) {
  this.employees.push(newEmployee);

  // Optionally: auto-select and load performance
  this.viewPerformance(newEmployee);
}


}
