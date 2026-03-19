import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  user = {
    username: '',
    password: ''
  };

  loading = false;
  erro = '';

  constructor(
  private auth: AuthService,
  private router: Router,
  private cdr: ChangeDetectorRef
) {}

  login() {
    this.loading = true;
    this.erro = '';
    this.loading = false;
    this.cdr.detectChanges(); 

    this.auth.login(this.user).subscribe({
      next: (res) => {

  const resposta = res?.trim();

  if (resposta === 'OK') {
    this.auth.setLogado();
    this.router.navigate(['/dashboard']);
  } else {
    this.erro = 'Usuário ou senha inválidos';
  }

  this.loading = false;
  this.cdr.detectChanges(); 
},
      error: () => {
        this.erro = 'Erro ao conectar com servidor';
        this.loading = false;
      }
    });
  }
}