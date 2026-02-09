import { Component, inject } from '@angular/core';
import { TaskService, TaskFilter } from '../../services/task.service';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItemComponent],
  template: `
    <div class="task-list-container">
      <div class="toolbar">
        <span class="pending-count">
          {{ taskService.pendingCount() }} {{ taskService.pendingCount() === 1 ? 'tarea pendiente' : 'tareas pendientes' }}
        </span>
        <div class="filters">
          @for (f of filters; track f.value) {
            <button
              class="filter-btn"
              [class.active]="taskService.currentFilter() === f.value"
              (click)="taskService.setFilter(f.value)"
            >
              {{ f.label }}
            </button>
          }
        </div>
      </div>

      <div class="task-list">
        @for (task of taskService.filteredTasks(); track task.id) {
          <app-task-item
            [task]="task"
            (toggle)="taskService.toggleTask($event)"
            (delete)="taskService.deleteTask($event)"
          />
        } @empty {
          <div class="empty-state">
            @switch (taskService.currentFilter()) {
              @case ('pending') {
                <p>No hay tareas pendientes</p>
              }
              @case ('completed') {
                <p>No hay tareas completadas</p>
              }
              @default {
                <p>No hay tareas. ¡Agrega una!</p>
              }
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .pending-count {
      font-size: 0.9rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .filters {
      display: flex;
      gap: 0.25rem;
      background: var(--border-color);
      border-radius: 8px;
      padding: 3px;
    }

    .filter-btn {
      padding: 0.4rem 0.85rem;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.85rem;
      font-family: inherit;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-btn.active {
      background: var(--surface-color);
      color: var(--text-color);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .filter-btn:hover:not(.active) {
      color: var(--text-color);
    }

    .task-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: var(--text-muted);
    }

    .empty-state p {
      font-size: 1.1rem;
    }
  `,
})
export class TaskListComponent {
  taskService = inject(TaskService);

  filters: { label: string; value: TaskFilter }[] = [
    { label: 'Todas', value: 'all' },
    { label: 'Pendientes', value: 'pending' },
    { label: 'Completadas', value: 'completed' },
  ];
}
