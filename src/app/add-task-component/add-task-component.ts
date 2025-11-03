import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, ActivatedRouteSnapshot, Route, Router } from '@angular/router';
import { TaskService } from '../services/task-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './add-task-component.html',
  styleUrl: './add-task-component.css',
})

export class AddTaskComponent {
  taskForm: FormGroup;
  taskId?: number;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {

    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      dueDate: [''],
      status: [false]
    });
  const taskId = this.route.snapshot.params['id']; 
  if (taskId) {
    this.taskId = +taskId;
    const existingTask = this.taskService.getTaskById(this.taskId);
    if (existingTask) {

      this.taskForm.patchValue({
        title: existingTask.title,
        description: existingTask.description,
        dueDate: existingTask.dueDate,
        status: existingTask.status,
      });
    }
  }
  }

   saveFormInLocalStorage() {
    if (this.taskForm.valid) {
      this.taskService.addTask(this.taskForm.value);
      this.router.navigate(['/']);
    }
  }

  resetForm() {
    this.taskForm.reset({ done: false });
  }
 


addOrUpdateTask() {
  if (this.taskForm.invalid) return;

  const formValue = this.taskForm.value;
  console.log("taskId", this.taskId);
  if (this.taskId) {

    const updatedTask = {
      id: this.taskId,
      ...formValue
    };

    this.taskService.updateTask(updatedTask);

  } else {
    const newTask = { id: 0, ...formValue };
    this.taskService.addTask(newTask);
  }

  this.router.navigate(['/']);
}
    
}
