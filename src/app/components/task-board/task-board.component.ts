import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskColumnComponent } from '../task-column/task-column.component';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [TaskColumnComponent],
  templateUrl: './task-board.component.html',
})
export class TaskBoardComponent {
  readonly taskService = inject(TaskService);
}
