import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task, TaskStatus } from '../models/tasks.model';

@Injectable({
  providedIn: 'root',
})
export class RxjsApiService {
  private tasksSubject = new BehaviorSubject<Task[]>([
    {
      id: 1,
      title: 'Learn Angular',
      description: 'Study Angular basics, Components, and Services concepts',
      completed: false,
      status: TaskStatus.InProgress,
    },
    {
      id: 2,
      title: 'Build Project',
      description:
        'Develop a commercial project using Angular and Tailwind CSS',
      completed: true,
      status: TaskStatus.Completed,
    },
    {
      id: 3,
      title: 'Write Tests',
      description: 'Unit tests and Integration tests for the project',
      completed: false,
      status: TaskStatus.Pending,
    },
    {
      id: 4,
      title: 'Deploy Application',
      description: 'Deploy the application to hosting platform',
      completed: false,
      status: TaskStatus.Pending,
    },
  ]);

  // Public observables
  getTasks$(): Observable<Task[]> {
    return this.tasksSubject.asObservable();
  }

  getTasksValue(): Task[] {
    return this.tasksSubject.value;
  }

  // CRUD Operations
  addTask(task: Task): void {
    const tasks = this.tasksSubject.value;
    this.tasksSubject.next([...tasks, task]);
  }

  updateTask(updatedTask: Task): void {
    const tasks = this.tasksSubject.value;
    const index = tasks.findIndex((task) => task.id === updatedTask.id);
    if (index !== -1) {
      const newTasks = [...tasks];
      newTasks[index] = updatedTask;
      this.tasksSubject.next(newTasks);
    }
  }

  // Utility method
  generateId(): number {
    const tasks = this.tasksSubject.value;
    return tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  }
}
