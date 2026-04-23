import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-column',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  templateUrl: './task-column.component.html',
})
export class TaskColumnComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) status!: TaskStatus;
  @Input({ required: true }) tasks: Task[] = [];

  readonly taskService = inject(TaskService);

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(): void {
    const taskId = this.taskService.draggingTaskId();

    if (!taskId) {
      return;
    }

    this.taskService.moveTask(taskId, this.status);
    this.taskService.endDragging();
  }

  trackByTaskId(_: number, task: Task): string {
    return task.id;
  }
}
