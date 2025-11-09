import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskStatus } from '../../../../models/tasks.model';

@Component({
  selector: 'app-task-filter',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.scss',
})
export class TaskFilterComponent {
  @Input() currentFilter: string = 'all';
  @Output() filterChange = new EventEmitter<string>();
  @Output() clearFilter = new EventEmitter<void>();

  // filter options
  filterOptions = [
    {
      value: 'all',
      label: 'All Tasks',
      count: 0,
      class: 'bg-gray-100 text-gray-800',
    },
    {
      value: TaskStatus.Pending,
      label: 'Pending Tasks',
      count: 0,
      class: 'bg-yellow-100 text-yellow-800',
    },
    {
      value: TaskStatus.InProgress,
      label: 'In Progress Tasks',
      count: 0,
      class: 'bg-blue-100 text-blue-800',
    },
    {
      value: TaskStatus.Completed,
      label: 'Completed Tasks',
      count: 0,
      class: 'bg-green-100 text-green-800',
    },
  ];

  @Input() set taskCounts(counts: {
    all: number;
    pending: number;
    inProgress: number;
    completed: number;
  }) {
    this.filterOptions[0].count = counts.all;
    this.filterOptions[1].count = counts.pending;
    this.filterOptions[2].count = counts.inProgress;
    this.filterOptions[3].count = counts.completed;
  }

  onFilterChange(filter: string): void {
    this.currentFilter = filter;
    this.filterChange.emit(filter);
  }

  onClearFilter(): void {
    this.currentFilter = 'all';
    this.clearFilter.emit();
  }

  //  default label
  getActiveFilterLabel(): string {
    return (
      this.filterOptions.find((opt) => opt.value === this.currentFilter)
        ?.label || 'All Tasks'
    );
  }
  getShortLabel(fullLabel: string): string {
    const shortLabels: { [key: string]: string } = {
      'All Tasks': 'All',
      'Pending Tasks': 'Pending',
      'In Progress Tasks': 'In Progress',
      'Completed Tasks': 'Completed',
    };
    return shortLabels[fullLabel] || fullLabel.split(' ').pop() || fullLabel;
  }
}
