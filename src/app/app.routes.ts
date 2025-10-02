import { Routes } from '@angular/router';
import { TaskForm } from './task-form/task-form';
import { TaskList } from './task-list/task-list';
import { Function } from './service/function';
export const routes: Routes = [
    {path: '', component: TaskForm},
    {path: 'task-list', component: TaskList},
    {path: 'function', component: Function}

];
