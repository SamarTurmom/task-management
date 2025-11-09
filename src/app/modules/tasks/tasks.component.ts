import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './tasks.component.html',
})
export class TasksComponent {}
