import { CommonModule } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskFormData } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form-modal.component.html',
})
export class TaskFormModalComponent {
  readonly taskService = inject(TaskService);

  formData: TaskFormData = this.createEmptyForm();

  constructor() {
    effect(() => {
      const isOpen = this.taskService.modalOpen();
      const editingTask = this.taskService.editingTask();

      if (!isOpen) {
        this.formData = this.createEmptyForm();
        return;
      }

      if (editingTask) {
        this.formData = {
          title: editingTask.title,
          due: editingTask.due,
          level: editingTask.level,
          desc: editingTask.desc,
        };
        return;
      }

      this.formData = this.createEmptyForm();
    });
  }

  submit(): void {
    const title = this.formData.title.trim();
    const desc = this.formData.desc.trim();

    if (!title || !this.formData.due) {
      return;
    }

    this.taskService.saveTask({
      ...this.formData,
      title,
      desc,
    });
  }

  close(): void {
    this.taskService.closeModal();
  }

  get isEditing(): boolean {
    return this.taskService.editingTask() !== null;
  }

  private createEmptyForm(): TaskFormData {
    return {
      title: '',
      due: '',
      level: 'low',
      desc: '',
    };
  }
}
