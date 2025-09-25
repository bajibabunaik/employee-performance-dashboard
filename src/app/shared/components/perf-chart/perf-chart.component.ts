import { Component, Input, ViewChild, ElementRef, AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';
import { PerformanceData } from '../../../core/models/employee.models';
import { Chart, LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, BarController, BarElement, PieController, ArcElement, Tooltip, Legend } from 'chart.js';

@Component({
  selector: 'app-perf-chart',
  templateUrl: './perf-chart.component.html',
  styleUrls: ['./perf-chart.component.scss']
})
export class PerfChartComponent implements AfterViewInit, OnChanges {

  @Input() data: PerformanceData[] = [];
  @Input() chartType: 'line' | 'bar' | 'pie' | undefined;

  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  chartInstance!: Chart;

  constructor() {
    // Register all required Chart.js components
    Chart.register(
      LineController, LineElement, PointElement, LinearScale, CategoryScale, Title,
      BarController, BarElement,
      PieController, ArcElement,
      Tooltip, Legend
    );
  }

  ngAfterViewInit() {
    this.renderChart();
  }

  ngOnChanges(changes: SimpleChanges) {
    if ((changes['data'] && !changes['data'].firstChange) || (changes['chartType'] && !changes['chartType'].firstChange)) {
      this.renderChart();
    }
  }

  private renderChart() {
    if (!this.chartCanvas) return;

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    // Default to 'line' chart if chartType is missing or invalid
    const type = this.chartType && ['line', 'bar', 'pie'].includes(this.chartType) ? this.chartType : 'line';

    // Common labels from data
    const labels = this.data.map(d => d.month);
    const scores = this.data.map(d => d.score);

    // Setup chart config based on type
    let config: any;

    if (type === 'pie') {
      // Pie chart config
      config = {
        type: 'pie',
        data: {
          labels,
          datasets: [{
            label: 'Performance',
            data: scores,
            backgroundColor: [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'
            ],
            hoverOffset: 30,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right'
            },
            tooltip: {
              enabled: true
            }
          }
        }
      };
    } else {
      // Line or Bar chart config
      config = {
        type: type,
        data: {
          labels,
          datasets: [{
            label: 'Performance',
            data: scores,
            borderColor: 'blue',
            backgroundColor: type === 'bar' ? 'lightblue' : 'rgba(0,0,255,0.1)',
            fill: type === 'line',
            tension: 0.3,
            borderWidth: 2,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              suggestedMax: 100
            }
          },
          plugins: {
            legend: {
              display: true,
              position: 'top'
            },
            tooltip: {
              enabled: true
            }
          }
        }
      };
    }

    this.chartInstance = new Chart(this.chartCanvas.nativeElement, config);
  }
}
