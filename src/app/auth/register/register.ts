import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ValidatorFn, AbstractControl } from '@angular/forms';

export const confirmPasswordValidator: ValidatorFn = (control: AbstractControl) => {
  const formGroup = control as FormGroup;
  const password = formGroup.get('password')?.value;
  const confirmPassword = formGroup.get('confirmPassword')?.value;

  return password === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {
  registerForm!: FormGroup;

  ngOnInit(): void {
    this.registerForm = new FormGroup(
      {
        name: new FormControl('', Validators.required),
        email: new FormControl('', [Validators.required, Validators.email]),
        username: new FormControl('', [Validators.required, Validators.pattern(/^\S*$/)]),
        password: new FormControl('', [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/),
        ]),
        confirmPassword: new FormControl('', Validators.required),
      },
      { validators: confirmPasswordValidator }
    );
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      console.log('Form is valid!', this.registerForm.value);
      this.registerForm.reset();
      alert('Registration successful!');
    } else {
      console.log('Form is invalid!');
      this.registerForm.markAllAsTouched();
      alert('Please correct the errors in the form.');
    }
  }
}
