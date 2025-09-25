export interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
    performanceScore?: number;
}

export interface PerformanceData {
  month: string;
  score: number;
}
