import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  darkMode = false;
  defaultChartType: string = 'line';

  @Output() chartTypeChange = new EventEmitter<string>();
  @Output() darkModeChange = new EventEmitter<boolean>();

toggleDarkMode() {
  this.darkMode = !this.darkMode;
  this.darkModeChange.emit(this.darkMode);
  if (this.darkMode) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}



  onChartTypeChange() {
  this.chartTypeChange.emit(this.defaultChartType);
}

  resetData() {
    this.darkMode = false;
    this.defaultChartType = 'bar';
    this.chartTypeChange.emit(this.defaultChartType);
    this.darkModeChange.emit(this.darkMode);
    document.body.classList.remove('dark-mode');
  }
}
