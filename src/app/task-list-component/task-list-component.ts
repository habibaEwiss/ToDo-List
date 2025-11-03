import { Component, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MatAnchor } from "@angular/material/button";
import { Task, TaskService } from '../services/task-service';
import { MatCardTitle } from '@angular/material/card';
import { MatCardContent } from '@angular/material/card';
import { MatCardActions } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';

@Component({
  selector: 'app-task-list-component',
  imports: [MatIcon, RouterLink, RouterModule , MatButton , MatAnchor, MatCardTitle, MatCardContent, MatCardActions , MatCard],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.css',
})
export class TaskListComponent implements OnInit {

tasks : Task[] = []

constructor(private taskService: TaskService ,private router: Router) {}

ngOnInit(){
  this.loadTasks(); 
}

loadTasks() {
    this.tasks = this.taskService.getTasks();
  }


 deleteTask(id : number) {
    this.taskService.deleteTask(id);
    this.loadTasks()
  }
  editTask(id: number) {
    this.router.navigate([`/edit-task/${id}`]);

  }
}
