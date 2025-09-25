import { Component } from '@angular/core';
import { PerformanceData } from '../../core/models/employee.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent {

   constructor(private router: Router) { }
  
  avgScoreData: PerformanceData[] = [
    { month: 'Jan', score: 75 },
    { month: 'Feb', score: 80 },
    { month: 'Mar', score: 90 }
  ];

  distributionData: PerformanceData[] = [
    { month: 'Jan', score: 50 },
    { month: 'Feb', score: 60 },
    { month: 'Mar', score: 70 }
  ];

   navigateToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
