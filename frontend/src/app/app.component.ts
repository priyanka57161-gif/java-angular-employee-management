import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from './employee.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  employees: Employee[] = [];

  employee: Employee = this.emptyEmployee();

  searchTerm = '';
  isEditing = false;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  emptyEmployee(): Employee {
    return {
      firstName: '',
      lastName: '',
      email: '',
      department: '',
      salary: 0
    };
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load employees. Check whether the backend is running.';
        this.loading = false;
      }
    });
  }

  saveEmployee(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const request = this.isEditing && this.employee.id
      ? this.employeeService.updateEmployee(this.employee.id, this.employee)
      : this.employeeService.addEmployee(this.employee);

    request.subscribe({
      next: () => {
        this.successMessage = this.isEditing
          ? 'Employee updated successfully.'
          : 'Employee added successfully.';
        this.resetForm();
        this.loadEmployees();
      },
      error: () => {
        this.errorMessage = 'Unable to save employee. Check the form and backend connection.';
      }
    });
  }

  editEmployee(employee: Employee): void {
    this.employee = { ...employee };
    this.isEditing = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  deleteEmployee(id: number | undefined): void {
    if (id === undefined || !confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.successMessage = 'Employee deleted successfully.';
        this.loadEmployees();
      },
      error: () => {
        this.errorMessage = 'Unable to delete employee.';
      }
    });
  }

  searchEmployees(): void {
    const term = this.searchTerm.trim();

    if (!term) {
      this.loadEmployees();
      return;
    }

    this.employeeService.searchEmployees(term).subscribe({
      next: (data) => this.employees = data,
      error: () => this.errorMessage = 'Employee search failed.'
    });
  }

  resetForm(): void {
    this.employee = this.emptyEmployee();
    this.isEditing = false;
  }
}
