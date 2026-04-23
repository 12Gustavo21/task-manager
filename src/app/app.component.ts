import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { TaskBoardComponent } from './components/task-board/task-board.component';
import { TaskFormModalComponent } from './components/task-form-modal/task-form-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, TaskBoardComponent, TaskFormModalComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {}
