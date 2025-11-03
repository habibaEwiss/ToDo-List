import { U } from '@angular/cdk/keycodes';
import { Injectable } from '@angular/core';


export interface Task {
  id: number;
  title: string;
  description: string;
  category?: string;
  status?: string;
  dueDate?: string;
}

@Injectable({
  providedIn: 'root'
})

export class TaskService {
  private KeyOfTasksInStoring = 'tasks';

  getTasks(): Task[] {
    return JSON.parse(localStorage.getItem(this.KeyOfTasksInStoring) || '[]');
  }

  getTaskById(id: number): Task | undefined {
    return this.getTasks().find(task => task.id === id);
  }

  addTask(task: Task) {
    const tasks = this.getTasks();
    task.id = new Date().getTime();
    tasks.push(task);
    localStorage.setItem(this.KeyOfTasksInStoring, JSON.stringify(tasks));
  }

  updateTask(updatedTask: Task) {
    const tasks = this.getTasks().map(task =>
      task.id === updatedTask.id ? updatedTask : task
    );
    localStorage.removeItem(this.KeyOfTasksInStoring);
    console.log("updatedTask",updatedTask, localStorage.getItem(this.KeyOfTasksInStoring));  
    this.addTask(updatedTask);
    // localStorage.setItem(this.KeyOfTasksInStoring, JSON.stringify(tasks));
  }

  deleteTask(id: number) {
    const tasks = this.getTasks().filter(task => task.id !== id);
    localStorage.setItem(this.KeyOfTasksInStoring, JSON.stringify(tasks));
  }
}
