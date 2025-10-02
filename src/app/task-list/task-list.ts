import { Component } from '@angular/core';
import { CommonModule  } from '@angular/common';  
import { Function, Task } from '../service/function';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  constructor(private taskService: Function) {}

  get tasks(): Task[] {
    return this.taskService.getTasks();
  }

  toggleCompleted(task: Task) {
    this.taskService.toggleTaskCompleted(task.id);
  }
}
