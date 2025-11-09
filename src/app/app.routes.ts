import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/tasks/tasks.component').then((c) => c.TasksComponent),
    children: [
      { path: '', redirectTo: 'list', pathMatch: 'full' },
      {
        path: 'list',
        loadComponent: () =>
          import('./modules/tasks/task-list/task-list.component').then(
            (c) => c.TaskListComponent
          ),
      },
      {
        path: 'add',
        loadComponent: () =>
          import('./modules/tasks/task-list/add-task/add-task.component').then(
            (c) => c.TaskFormComponent
          ),
      },
      { path: '**', redirectTo: 'list' },
    ],
  },
  { path: '**', redirectTo: '' },
];
