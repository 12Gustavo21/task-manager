import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.component.html',
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;

  readonly taskService = inject(TaskService);

  onDragStart(): void {
    this.taskService.startDragging(this.task.id);
  }

  onDragEnd(): void {
    this.taskService.endDragging();
  }

  editTask(): void {
    this.taskService.openEditModal(this.task);
  }

  deleteTask(): void {
    this.taskService.deleteTask(this.task.id);
  }
}
