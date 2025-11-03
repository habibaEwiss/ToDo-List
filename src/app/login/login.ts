import { Component, OnInit } from "@angular/core";
import { MatCard, MatCardTitle, MatCardContent } from "@angular/material/card";
import { FormsModule, NgForm } from "@angular/forms";
import { MatFormField, MatInput, MatError } from "@angular/material/input";
import { MatButton } from "@angular/material/button";
import { JsonPipe } from "@angular/common";

@Component({
  selector: "login",
  templateUrl: "./login.html",
  styleUrls: ["./login.css"],
  imports: [
    MatCard,
    MatCardTitle,
    MatCardContent,
    FormsModule,
    MatFormField,
    MatInput,
    MatButton,
    JsonPipe,
    MatError,
   ],
  providers:[]
})

export class LoginComponent implements OnInit {
  val = {
    email: "Habiba@amr.com",
    password: "12345",
  };

  constructor() {}

  ngOnInit() {}

  login(loginForm: NgForm, submit: any) {
    console.log(loginForm.value, loginForm.valid, submit);
    console.log("val", this.val);
  }
}
