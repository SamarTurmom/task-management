import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Task, TaskStatus } from '../models/tasks.model';
import { RxjsApiService } from './rxjs-api.service';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private rxjsApi = inject(RxjsApiService);

  // Public observables
  tasks$ = this.rxjsApi.getTasks$();

  // Derived observables for statistics
  totalTasks$ = this.tasks$.pipe(map((tasks) => tasks.length));

  completedTasks$ = this.tasks$.pipe(
    map((tasks) => tasks.filter((task) => task.completed).length)
  );

  inProgressTasks$ = this.tasks$.pipe(
    map(
      (tasks) =>
        tasks.filter((task) => task.status === TaskStatus.InProgress).length
    )
  );

  pendingTasks$ = this.tasks$.pipe(
    map(
      (tasks) =>
        tasks.filter((task) => task.status === TaskStatus.Pending).length
    )
  );

  // CRUD Operations
  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = {
      ...task,
      id: this.rxjsApi.generateId(),
    };
    this.rxjsApi.addTask(newTask);
  }

  updateTask(updatedTask: Task): void {
    this.rxjsApi.updateTask(updatedTask);
  }

  getTaskById(id: number): Observable<Task | undefined> {
    return this.tasks$.pipe(
      map((tasks) => tasks.find((task) => task.id === id))
    );
  }

  // Filtering methods
  getTasksByStatus(status: TaskStatus): Observable<Task[]> {
    return this.tasks$.pipe(
      map((tasks) => tasks.filter((task) => task.status === status))
    );
  }

  getCompletedTasks(): Observable<Task[]> {
    return this.tasks$.pipe(
      map((tasks) => tasks.filter((task) => task.completed))
    );
  }
}
