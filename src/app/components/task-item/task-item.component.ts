import { Component, input, output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  template: `
    <div class="task-item" [class.completed]="task().completed">
      <label class="checkbox-label">
        <input
          type="checkbox"
          [checked]="task().completed"
          (change)="toggle.emit(task().id)"
        />
        <span class="checkmark"></span>
        <span class="task-title">{{ task().title }}</span>
      </label>
      <button class="delete-btn" (click)="delete.emit(task().id)" title="Eliminar tarea">
        &times;
      </button>
    </div>
  `,
  styles: `
    .task-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.875rem 1rem;
      background: var(--surface-color);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      transition: all 0.2s;
    }

    .task-item:hover {
      border-color: var(--primary-color);
    }

    .task-item.completed {
      opacity: 0.6;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex: 1;
      cursor: pointer;
      min-width: 0;
    }

    input[type="checkbox"] {
      display: none;
    }

    .checkmark {
      width: 22px;
      height: 22px;
      min-width: 22px;
      border: 2px solid var(--border-color);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    input[type="checkbox"]:checked + .checkmark {
      background: var(--primary-color);
      border-color: var(--primary-color);
    }

    input[type="checkbox"]:checked + .checkmark::after {
      content: '\\2713';
      color: white;
      font-size: 14px;
      font-weight: bold;
    }

    .task-title {
      font-size: 1rem;
      color: var(--text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .completed .task-title {
      text-decoration: line-through;
      color: var(--text-muted);
    }

    .delete-btn {
      background: none;
      border: none;
      color: var(--text-muted);
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0 0.25rem;
      line-height: 1;
      transition: color 0.2s;
      margin-left: 0.5rem;
    }

    .delete-btn:hover {
      color: var(--danger-color);
    }
  `,
})
export class TaskItemComponent {
  task = input.required<Task>();
  toggle = output<number>();
  delete = output<number>();
}
