import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Student } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private readonly studentService = inject(StudentService);

  students: Student[] = [];
  filteredStudents: Student[] = [];
  form: Student = this.emptyForm();
  editingId: number | null = null;
  searchTerm = '';
  loading = false;
  saving = false;
  message = '';
  error = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  private emptyForm(): Student {
    return { fullName: '', email: '', course: '', age: 18 };
  }

  loadStudents(): void {
    this.loading = true;
    this.error = '';
    this.studentService.getAll().subscribe({
      next: data => {
        this.students = data;
        this.applySearch();
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load students. Check that Spring Boot and PostgreSQL are running.';
        this.loading = false;
      }
    });
  }

  applySearch(): void {
    const term = this.searchTerm.trim().toLowerCase();
    this.filteredStudents = this.students.filter(s =>
      s.fullName.toLowerCase().includes(term) ||
      s.email.toLowerCase().includes(term) ||
      s.course.toLowerCase().includes(term)
    );
  }

  submitForm(): void {
    this.message = '';
    this.error = '';
    this.saving = true;
    const request = this.editingId === null
      ? this.studentService.create(this.form)
      : this.studentService.update(this.editingId, this.form);

    request.subscribe({
      next: () => {
        this.message = this.editingId === null ? 'Student added successfully.' : 'Student updated successfully.';
        this.resetForm();
        this.loadStudents();
        this.saving = false;
      },
      error: (err: HttpErrorResponse) => {
        this.error = this.getErrorMessage(err);
        this.saving = false;
      }
    });
  }

  edit(student: Student): void {
    this.editingId = student.id ?? null;
    this.form = { ...student };
    this.message = '';
    this.error = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  remove(student: Student): void {
    if (student.id === undefined || !confirm(`Delete ${student.fullName}?`)) return;
    this.studentService.delete(student.id).subscribe({
      next: () => {
        this.message = 'Student deleted successfully.';
        if (this.editingId === student.id) this.resetForm();
        this.loadStudents();
      },
      error: (err: HttpErrorResponse) => this.error = this.getErrorMessage(err)
    });
  }

  resetForm(): void {
    this.form = this.emptyForm();
    this.editingId = null;
  }

  private getErrorMessage(err: HttpErrorResponse): string {
    if (err.status === 0) return 'Cannot connect to the backend. Make sure Spring Boot is running on port 8080.';
    if (err.error?.errors) return Object.values(err.error.errors).join('. ');
    return err.error?.message ?? 'Something went wrong. Please check the entered details.';
  }
}
