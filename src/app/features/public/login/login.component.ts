import { Component } from '@angular/core';
import { SecurityService } from '../../../core/services/security.service';
import { UserLoginRequest } from '../../../core/models/user.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  userLogin: UserLoginRequest={
    email:'',
    password:''
  };
  errorMessage: string = '';
  nom: string = 'John Doe';

  constructor(private securityService: SecurityService, private router: Router){}

  onLogin(formCtrl:NgForm): void {
    if (formCtrl.invalid) {
      this.errorMessage='Veuillez remplir tous les champs du formulaire.';
      return;
    }
    const loginResult= this.securityService.login(this.userLogin);
    if (loginResult!=null){
      this.router.navigate(['/private/dash']);
    }
  }

  isFieldInvalid(fieldName: string, formCtrl: NgForm): boolean {
    const fieldCtrl = formCtrl.controls[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }

}
