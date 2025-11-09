import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Task, TaskStatus, TaskForm } from '../../../../models/tasks.model';
import { TaskService } from '../../../../services/task.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-task',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.scss',
})
export class TaskFormComponent implements OnInit {
  taskForm!: FormGroup;
  isSubmitting = false;

  // Status options for dropdown - Updated to English
  statusOptions = [
    { value: TaskStatus.Pending, label: 'Pending' },
    { value: TaskStatus.InProgress, label: 'In Progress' },
    { value: TaskStatus.Completed, label: 'Completed' },
  ];

  @Output() taskCreated = new EventEmitter<Task>();
  @Output() cancel = new EventEmitter<void>();

  // constructor(private fb: FormBuilder, private taskService: TaskService) {}
  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.taskForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ],
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(500),
        ],
      ],
      status: [TaskStatus.Pending, Validators.required],
      dueDate: [null],
    });
  }
  onSubmit(): void {
    if (this.taskForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;

      const formData: TaskForm = this.taskForm.value;
      const taskData: Omit<Task, 'id'> = {
        ...formData,
        completed: formData.status === TaskStatus.Completed,
      };

      this.taskService.addTask(taskData);
      this.isSubmitting = false;

      // Navigate back to task list
      this.router.navigate(['/list']);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.router.navigate(['/list']);
  }
  private markFormGroupTouched(): void {
    Object.keys(this.taskForm.controls).forEach((key) => {
      const control = this.taskForm.get(key);
      control?.markAsTouched();
    });
  }

  // Helper methods for template validation - Updated error messages to English
  isFieldInvalid(fieldName: string): boolean {
    const field = this.taskForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.taskForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) {
        return 'This field is required';
      }
      if (field.errors['minlength']) {
        return `Minimum length is ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['maxlength']) {
        return `Maximum length is ${field.errors['maxlength'].requiredLength} characters`;
      }
    }
    return '';
  }

  // Getter methods for template
  get title() {
    return this.taskForm.get('title');
  }
  get description() {
    return this.taskForm.get('description');
  }
  get status() {
    return this.taskForm.get('status');
  }
}
