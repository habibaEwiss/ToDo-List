import { Component } from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';
import { MatButton } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-bar-component',
  imports: [MatToolbar, MatButton, RouterModule],
  templateUrl: './nav-bar-component.html',
  styleUrl: './nav-bar-component.css',
})
export class NavBarComponent {

}

