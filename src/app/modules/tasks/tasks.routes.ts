import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tasks',
    loadComponent: () =>
      import('./task-list/task-list.component').then(
        (c) => c.TaskListComponent
      ),
  },
  {
    path: 'add-task',
    loadComponent: () =>
      import('./task-list/add-task/add-task.component').then(
        (c) => c.TaskFormComponent
      ),
  },
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  { path: '**', redirectTo: '/tasks' },
];
