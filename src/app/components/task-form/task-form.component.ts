import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form class="task-form" (ngSubmit)="addTask()">
      <input
        type="text"
        [(ngModel)]="newTaskTitle"
        name="taskTitle"
        placeholder="¿Qué necesitas hacer?"
        autocomplete="off"
      />
      <button type="submit" [disabled]="!newTaskTitle.trim()">Agregar</button>
    </form>
  `,
  styles: `
    .task-form {
      display: flex;
      gap: 0.75rem;
    }

    input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 2px solid var(--border-color);
      border-radius: 8px;
      font-size: 1rem;
      font-family: inherit;
      background: var(--surface-color);
      color: var(--text-color);
      transition: border-color 0.2s;
    }

    input::placeholder {
      color: var(--text-muted);
    }

    input:focus {
      outline: none;
      border-color: var(--primary-color);
    }

    button {
      padding: 0.75rem 1.5rem;
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-family: inherit;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
      white-space: nowrap;
    }

    button:hover:not(:disabled) {
      background: var(--primary-hover);
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `,
})
export class TaskFormComponent {
  private taskService = inject(TaskService);
  newTaskTitle = '';

  addTask(): void {
    this.taskService.addTask(this.newTaskTitle);
    this.newTaskTitle = '';
  }
}
