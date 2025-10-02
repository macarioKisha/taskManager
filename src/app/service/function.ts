import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Function {
  private tasks : Task[] =[];
  private nextId = 1;

  constructor() {}

  getTasks():Task[] {
    return this.tasks;
  }

  addTask(title: string){
    const newTask = {
      id: this.nextId++,
      title,
      completed: false,
    };
    this.tasks.push(newTask);
  }

  toggleTaskCompleted(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  }

  getTotalTasks(): number {
    return this.tasks.length;
  }
}
