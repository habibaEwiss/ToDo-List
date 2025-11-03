import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from "./nav-bar-component/nav-bar-component";
import { AddTaskComponent } from "./add-task-component/add-task-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBarComponent, AddTaskComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'ToDoProject';
}
