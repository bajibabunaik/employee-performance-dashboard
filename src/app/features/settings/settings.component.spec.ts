import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SettingsComponent } from './settings.component';
import { By } from '@angular/platform-browser';

describe('SettingsComponent', () => {
  let component: SettingsComponent;
  let fixture: ComponentFixture<SettingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SettingsComponent]
    });
    fixture = TestBed.createComponent(SettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle dark mode and update the document body class', () => {
    spyOn(document.body.classList, 'add');
    spyOn(document.body.classList, 'remove');
    
    component.toggleDarkMode();
    expect(component.darkMode).toBeTrue();
    expect(document.body.classList.add).toHaveBeenCalledWith('dark-mode');
    
    component.toggleDarkMode();
    expect(component.darkMode).toBeFalse();
    expect(document.body.classList.remove).toHaveBeenCalledWith('dark-mode');
  });

  it('should emit chart type change when onChartTypeChange is called', () => {
    spyOn(component.chartTypeChange, 'emit');
    component.onChartTypeChange();
    expect(component.chartTypeChange.emit).toHaveBeenCalledWith('line');
  });

  it('should reset data to default values when resetData is called', () => {
    spyOn(component.chartTypeChange, 'emit');
    spyOn(component.darkModeChange, 'emit');
    
    component.resetData();
    
    expect(component.darkMode).toBeFalse();
    expect(component.defaultChartType).toBe('bar');
    expect(document.body.classList.remove).toHaveBeenCalledWith('dark-mode');
    expect(component.chartTypeChange.emit).toHaveBeenCalledWith('bar');
    expect(component.darkModeChange.emit).toHaveBeenCalledWith(false);
  });
});
