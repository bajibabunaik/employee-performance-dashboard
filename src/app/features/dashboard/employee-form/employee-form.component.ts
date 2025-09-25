import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../../../core/services/employee.service';
import { StateService } from '../../../core/services/state.service';
import { Employee } from '../../../core/models/employee.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent {
  @Output() employeeAdded = new EventEmitter<Employee>();

  form: FormGroup;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private state: StateService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      role: ['', Validators.required],
      department: ['', Validators.required],
      performanceScore: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const value = this.form.value;

    const newEmployee: Employee & { performanceScore?: number } = {
      id: 0, // backend will assign
      name: value.name,
      role: value.role,
      department: value.department,
      performanceScore: value.performanceScore
    } as any;

    this.service.addEmployee(newEmployee as any).subscribe({
      next: (created) => {
        // normalize response into Employee type
        const emp: Employee = {
          id: created.id,
          name: created.name,
          role: created.role,
          department: created.department
        };

        // ✅ update global state
        this.state.addEmployee(emp);

        // ✅ emit to dashboard so it updates immediately
        this.employeeAdded.emit(emp);

        // reset form
        this.form.reset({ performanceScore: 0 });
        this.submitting = false;

        alert('Employee added successfully!');
        this.router.navigate(['/']); // go back to dashboard
      },
      error: (err) => {
        this.submitting = false;
        alert('Failed to add employee: ' + err?.message);
      }
    });
  }

  cancel() {
    this.router.navigate(['/']);
  }
}
