import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ILogin } from '../Interface/ILogin';
import { AuthService } from '../../Services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { DataResponse } from '../Interface/DataResponse';
import { IResponseLogin } from '../Interface/IResponseLogin';
import { IUserProfile } from '../Interface/IUserProfile';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {

  loginForm!: FormGroup;
  loginUser: ILogin = {} as ILogin;
  /**
   */
  constructor(private fb: FormBuilder, private auth: AuthService, private toastrservice: ToastrService, private router: Router) { }
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }




  handleSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      this.loginUser.username = email;
      this.loginUser.password = password;
      console.log(`haciendo login==>${JSON.stringify(this.loginUser)}`)
      this.auth.login(this.loginUser).subscribe({
        next: (res: DataResponse<IResponseLogin>) => {
          if (res.success) {
            const usuario: IUserProfile = res.data.user;
            const userString: string = JSON.stringify(usuario);
            const token: string = res.data.token;
            if (token && userString) {
              this.auth.guardarClave("token",token);
              this.auth.guardarClave("perfil",userString);

              this.toastrservice.success(`Bienvenido! ${usuario.nombres}`, "Success", { timeOut: 3000, });
              this.loginForm.reset();
              this.router.navigate(['/']);
            }
            else{
                 this.auth.limpiar();
                  this.toastrservice.error(`Hubo un problema contacte el aministrador del sistema`, 'Error', {
              timeOut: 3000,
            });
            }

          }
          else {
             this.auth.limpiar();
            this.toastrservice.error(`${res.message}`, 'Error', {
              timeOut: 3000,
            });
          }
        },
        error: (err: any) => {
          this.toastrservice.error('everything is broken', 'Major Error', {
            timeOut: 3000,
          });
        }
      })
    }
  }


}
