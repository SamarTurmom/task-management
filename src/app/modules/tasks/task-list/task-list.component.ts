import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../../models/tasks.model';
import { TaskService } from '../../../services/task.service';
import { Subscription } from 'rxjs';
import { TaskFormComponent } from './add-task/add-task.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-task-list',
  imports: [CommonModule, TaskFormComponent, FormsModule, RouterModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent implements OnInit, OnDestroy {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  totalTasks = 0;
  completedTasks = 0;
  inProgressTasks = 0;
  pendingTasks = 0;
  showTaskForm = false;

  // Make TaskStatus available in the template
  TaskStatus = TaskStatus;

  // Filter properties
  statusFilter: string = 'all';

  // Filter options for dropdown
  filterOptions = [
    { value: 'all', label: 'All Tasks' },
    { value: TaskStatus.Pending, label: 'Pending Tasks' },
    { value: TaskStatus.InProgress, label: 'In Progress Tasks' },
    { value: TaskStatus.Completed, label: 'Completed Tasks' },
  ];

  private subscriptions = new Subscription();

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    // Subscribe to tasks - this ensures automatic updates
    this.subscriptions.add(
      this.taskService.tasks$.subscribe((tasks) => {
        this.tasks = tasks;
        this.applyFilter();
        this.updateTaskCounts();
      })
    );

    // Subscribe to statistics
    this.subscriptions.add(
      this.taskService.totalTasks$.subscribe((count) => {
        this.totalTasks = count;
      })
    );

    this.subscriptions.add(
      this.taskService.completedTasks$.subscribe((count) => {
        this.completedTasks = count;
      })
    );

    this.subscriptions.add(
      this.taskService.inProgressTasks$.subscribe((count) => {
        this.inProgressTasks = count;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  // Update task counts
  updateTaskCounts(): void {
    this.pendingTasks = this.tasks.filter(
      (task) => task.status === TaskStatus.Pending
    ).length;
  }

  // Filter methods
  onFilterChange(filter: string): void {
    this.statusFilter = filter;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.statusFilter === 'all') {
      this.filteredTasks = this.tasks;
    } else {
      this.filteredTasks = this.tasks.filter(
        (task) => task.status === this.statusFilter
      );
    }
  }

  // Get count for current filter
  getFilteredTasksCount(): number {
    return this.filteredTasks.length;
  }

  // Get count for specific status
  getStatusCount(status: string): number {
    if (status === 'all') {
      return this.tasks.length;
    }
    return this.tasks.filter((task) => task.status === status).length;
  }

  // Helper method to get active filter label
  getActiveFilterLabel(): string {
    const activeOption = this.filterOptions.find(
      (opt) => opt.value === this.statusFilter
    );
    return activeOption ? activeOption.label : 'All Tasks';
  }

  // Status update methods
  markAsInProgress(task: Task): void {
    const updatedTask: Task = {
      ...task,
      status: TaskStatus.InProgress,
      completed: false,
    };
    this.taskService.updateTask(updatedTask);
    // The list will automatically update via the tasks$ subscription
  }

  markAsCompleted(task: Task): void {
    const updatedTask: Task = {
      ...task,
      status: TaskStatus.Completed,
      completed: true,
    };
    this.taskService.updateTask(updatedTask);
    // The list will automatically update via the tasks$ subscription
  }

  // Get status classes for styling
  getStatusClasses(status: TaskStatus): string {
    const baseClasses = 'px-3 py-1 rounded-full text-xs font-medium';

    switch (status) {
      case TaskStatus.Pending:
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case TaskStatus.InProgress:
        return `${baseClasses} bg-blue-100 text-blue-800`;
      case TaskStatus.Completed:
        return `${baseClasses} bg-green-100 text-green-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  }

  // Get status text
  getStatusText(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.Pending:
        return 'Pending';
      case TaskStatus.InProgress:
        return 'In Progress';
      case TaskStatus.Completed:
        return 'Completed';
      default:
        return status;
    }
  }

  // Check if button should be disabled
  isInProgressDisabled(task: Task): boolean {
    return task.status === TaskStatus.InProgress;
  }

  isCompletedDisabled(task: Task): boolean {
    return task.status === TaskStatus.Completed;
  }

  // Form toggle methods
  toggleTaskForm(): void {
    this.showTaskForm = !this.showTaskForm;
  }

  onTaskCreated(): void {
    this.showTaskForm = false;
  }

  onCancelForm(): void {
    this.showTaskForm = false;
  }
}
