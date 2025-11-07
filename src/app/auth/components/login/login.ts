import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common'; 
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [ 
    ReactiveFormsModule, 
    CommonModule,
    HttpClientModule // Asegúrate de importar HttpClientModule aquí        
  ]
})
export class LoginComponent {
  private http = inject(HttpClient);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', Validators.required)
  });
  authService: any;
  
  funIngresar() {
    this.authService.loginConNest(this.loginForm.value).subscribe(
      (res: any) => {
        console.log(res);
      },
      (error: any) => {
        console.log(error);
      }
    );
    // alert("Ingresando...")
  }
}