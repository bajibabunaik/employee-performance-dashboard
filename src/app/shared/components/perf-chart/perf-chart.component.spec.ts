import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PerfChartComponent } from './perf-chart.component';
import { PerformanceData } from '../../../core/models/employee.models';
import { By } from '@angular/platform-browser';
import { Chart } from 'chart.js';

describe('PerfChartComponent', () => {
  let component: PerfChartComponent;
  let fixture: ComponentFixture<PerfChartComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PerfChartComponent]
    });
    fixture = TestBed.createComponent(PerfChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a chart when data is provided', () => {
    const data: PerformanceData[] = [
      { month: 'Jan', score: 75 },
      { month: 'Feb', score: 80 },
      { month: 'Mar', score: 90 }
    ];
    component.data = data;
    fixture.detectChanges();

    // Check if a canvas element exists
    const canvasElement = fixture.nativeElement.querySelector('canvas');
    expect(canvasElement).toBeTruthy();
    
    // Check if Chart instance was created
    expect(component.chartInstance).toBeDefined();
  });

  it('should render line chart by default when chartType is not provided', () => {
    const data: PerformanceData[] = [
      { month: 'Jan', score: 75 },
      { month: 'Feb', score: 80 },
      { month: 'Mar', score: 90 }
    ];
    component.data = data;
    component.chartType = undefined;
    fixture.detectChanges();

    expect(component.chartInstance.config.type).toBe('line');
  });

  it('should render bar chart when chartType is "bar"', () => {
    const data: PerformanceData[] = [
      { month: 'Jan', score: 75 },
      { month: 'Feb', score: 80 },
      { month: 'Mar', score: 90 }
    ];
    component.data = data;
    component.chartType = 'bar';
    fixture.detectChanges();

    expect(component.chartInstance.config.type).toBe('bar');
  });

  it('should render pie chart when chartType is "pie"', () => {
    const data: PerformanceData[] = [
      { month: 'Jan', score: 75 },
      { month: 'Feb', score: 80 },
      { month: 'Mar', score: 90 }
    ];
    component.data = data;
    component.chartType = 'pie';
    fixture.detectChanges();

    expect(component.chartInstance.config.type).toBe('pie');
  });

  it('should re-render the chart when data or chartType input changes', () => {
    const data1: PerformanceData[] = [
      { month: 'Jan', score: 75 },
      { month: 'Feb', score: 80 },
      { month: 'Mar', score: 90 }
    ];
    component.data = data1;
    component.chartType = 'line';
    fixture.detectChanges();
    
    // Save the initial chart instance
    const initialChartInstance = component.chartInstance;

    // Change input data
    const data2: PerformanceData[] = [
      { month: 'Apr', score: 95 },
      { month: 'May', score: 88 },
      { month: 'Jun', score: 92 }
    ];
    component.data = data2;
    component.chartType = 'pie';  // Change chart type
    fixture.detectChanges();

    // Ensure the chart is re-rendered by checking if the chart instance is different
    expect(component.chartInstance).not.toBe(initialChartInstance);
    expect(component.chartInstance.config.type).toBe('pie');
  });
});
