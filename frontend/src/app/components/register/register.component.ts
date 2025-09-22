import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  showPassword = false;         // Para mostrar/ocultar la contraseña
  showConfirmPassword = false;  // Para mostrar/ocultar la confirmación de contraseña
  loading = false;
  message = '';
  error = '';

  constructor(private http: HttpClient, private router: Router) {}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  register() {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    // Validaciones de los campos
    if (!this.username || !this.email || !this.password) {
      this.error = 'Todos los campos son obligatorios';
      this.message = '';
      return;
    }

    // Validación de que las contraseñas coincidan
    if (this.password !== this.confirmPassword) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }

    // Validación de la contraseña con la expresión regular
    if (!passwordRegex.test(this.password)) {
      this.error = 'La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y caracteres especiales.';
      this.message = '';
      return;
    }

    this.loading = true;
    this.error = '';
    this.message = '';

    // Enviar los datos al servidor
    this.http.post('http://localhost:8000/api/usuarios/registro/', {
      username: this.username,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        this.message = '¡Registro exitoso! Redirigiendo...';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al registrar. Intenta con otro nombre de usuario o correo.';
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
