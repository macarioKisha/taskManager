import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Function } from '../service/function';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  taskName: string = '';

  constructor(private taskService: Function) {}

  addTask() {
    if (this.taskName.trim()) {
      this.taskService.addTask(this.taskName.trim());
      this.taskName = '';
    }
  }
}
