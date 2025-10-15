import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  user = {
    username: '',
    password: '',
  };

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Login successful:', form.value);
      // Perform login logic here (e.g., call an authentication service)
      form.reset();
      alert('Login successful!');
    } else {
      console.log('Form is invalid');
    }
  }
}
