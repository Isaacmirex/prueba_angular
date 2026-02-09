import { Injectable, signal, computed } from '@angular/core';
import { Task } from '../models/task.model';

export type TaskFilter = 'all' | 'pending' | 'completed';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'angular-tasks';

  private tasks = signal<Task[]>(this.loadTasks());
  private filter = signal<TaskFilter>('all');

  readonly allTasks = this.tasks.asReadonly();
  readonly currentFilter = this.filter.asReadonly();

  readonly filteredTasks = computed(() => {
    const tasks = this.tasks();
    switch (this.filter()) {
      case 'pending':
        return tasks.filter(t => !t.completed);
      case 'completed':
        return tasks.filter(t => t.completed);
      default:
        return tasks;
    }
  });

  readonly pendingCount = computed(() =>
    this.tasks().filter(t => !t.completed).length
  );

  addTask(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;

    const task: Task = {
      id: Date.now(),
      title: trimmed,
      completed: false,
      createdAt: new Date(),
    };

    this.tasks.update(tasks => [task, ...tasks]);
    this.saveTasks();
  }

  toggleTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    this.saveTasks();
  }

  deleteTask(id: number): void {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
    this.saveTasks();
  }

  setFilter(filter: TaskFilter): void {
    this.filter.set(filter);
  }

  private saveTasks(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks()));
  }

  private loadTasks(): Task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
}
