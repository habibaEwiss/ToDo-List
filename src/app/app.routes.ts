import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list-component/task-list-component';
import { AddTaskComponent } from './add-task-component/add-task-component';
import { LoginComponent } from './login/login';

export const routes: Routes = [

        { path: '', component:TaskListComponent },
        // {path: 'Login' , component: LoginComponent },
        // { path: 'tasks/:id', component: TaskDetailsComponent },
        { path: 'add-task', component: AddTaskComponent },
        { path: 'edit-task/:id', component: AddTaskComponent }  ,
        { path: '**', redirectTo: '' }
      
];
