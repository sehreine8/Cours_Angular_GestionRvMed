import { Component } from '@angular/core';
import { SecurityService } from '../../../core/services/security.service';
import { UserLoginRequest } from '../../../core/models/user.model';
import { FormsModule } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule,JsonPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  userLogin: UserLoginRequest={
    email:'',
    password:''
  };
  nom: string = 'John Doe';

  constructor(private securityService: SecurityService, private router: Router){}

  onLogin(): void {
  
    const loginResult = this.securityService.login(this.userLogin);
    if (loginResult!= null) {
      this.router.navigate(['/private/dash']);
    } else {
      console.log('Login failed');
    }
  }
}
