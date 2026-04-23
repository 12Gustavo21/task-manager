import { Injectable, computed, signal } from '@angular/core';
import { Task, TaskFormData, TaskLevel, TaskStatus } from '../models/task.model';

function addDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Ler capítulo 3 de Algoritmos',
    due: addDaysISO(2),
    level: 'high',
    desc: 'Priorizar exercícios 3.1-3.5',
    status: 'todo',
  },
  {
    id: '2',
    title: 'Resolver lista de TS',
    due: addDaysISO(5),
    level: 'medium',
    desc: 'Atenção a generics',
    status: 'doing',
  },
  {
    id: '3',
    title: 'Revisão rápida: HTML/CSS',
    due: addDaysISO(10),
    level: 'low',
    desc: '30 minutos',
    status: 'done',
  },
];

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly _tasks = signal<Task[]>(INITIAL_TASKS.map((task) => ({ ...task })));

  readonly tasks = this._tasks.asReadonly();
  readonly modalOpen = signal(false);
  readonly editingTaskId = signal<string | null>(null);
  readonly draggingTaskId = signal<string | null>(null);

  readonly todoTasks = computed(() =>
    this.tasks().filter((task) => task.status === 'todo')
  );

  readonly doingTasks = computed(() =>
    this.tasks().filter((task) => task.status === 'doing')
  );

  readonly doneTasks = computed(() =>
    this.tasks().filter((task) => task.status === 'done')
  );

  readonly editingTask = computed(() => {
    const id = this.editingTaskId();
    if (!id) return null;
    return this.tasks().find((task) => task.id === id) ?? null;
  });

  openCreateModal(): void {
    this.editingTaskId.set(null);
    this.modalOpen.set(true);
  }

  openEditModal(task: Task): void {
    this.editingTaskId.set(task.id);
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
    this.editingTaskId.set(null);
  }

  saveTask(formData: TaskFormData): void {
    const currentTask = this.editingTask();

    if (currentTask) {
      this.updateTask(currentTask.id, formData);
    } else {
      this.addTask(formData);
    }

    this.closeModal();
  }

  addTask(formData: TaskFormData, status: TaskStatus = 'todo'): void {
    const newTask: Task = {
      id: this.generateId(),
      status,
      ...formData,
    };

    this._tasks.update((tasks) => [...tasks, newTask]);
  }

  updateTask(id: string, changes: Partial<Omit<Task, 'id'>>): void {
    this._tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, ...changes } : task))
    );
  }

  deleteTask(id: string): void {
    this._tasks.update((tasks) => tasks.filter((task) => task.id !== id));

    if (this.editingTaskId() === id) {
      this.closeModal();
    }
  }

  moveTask(id: string, status: TaskStatus): void {
    this._tasks.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }

  startDragging(id: string): void {
    this.draggingTaskId.set(id);
  }

  endDragging(): void {
    this.draggingTaskId.set(null);
  }

  levelLabel(level: TaskLevel): string {
    switch (level) {
      case 'high':
        return 'Alta';
      case 'medium':
        return 'Média';
      default:
        return 'Baixa';
    }
  }

  proximityClass(dueISO: string): string {
    const today = new Date();
    const due = new Date(`${dueISO}T00:00:00`);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diff < 0) return 'bg-slate-500';
    if (diff <= 1) return 'bg-red-500';
    if (diff <= 3) return 'bg-orange-400';
    if (diff <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  }

  private generateId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }
}
