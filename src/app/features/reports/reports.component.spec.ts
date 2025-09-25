import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportsComponent } from './reports.component';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('ReportsComponent', () => {
  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(() => {
    // Mock Router
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    
    TestBed.configureTestingModule({
      declarations: [ReportsComponent],
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    });

    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize avgScoreData and distributionData', () => {
    expect(component.avgScoreData.length).toBe(3);
    expect(component.avgScoreData[0].month).toBe('Jan');
    expect(component.avgScoreData[1].score).toBe(80);
    
    expect(component.distributionData.length).toBe(3);
    expect(component.distributionData[2].month).toBe('Mar');
    expect(component.distributionData[0].score).toBe(50);
  });

  it('should navigate to the dashboard when navigateToDashboard is called', () => {
    component.navigateToDashboard();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });
});
