import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { LucideAngularModule, Search } from 'lucide-angular';
import { IUserRegister } from '../../Interface/IUserRegister';
import { AuthService } from '../../../Services/auth-service';
import { IDepartamento } from '../../Interface/IDepartamento';
import { DataResponse } from '../../Interface/DataResponse';
import { ConsultaJceResponse } from '../../Interface/ConsultaJceResponse';
import { IUserDataService } from '../../Interface/IUserDataService';
import { IResponseTokenDataService } from '../../Interface/IResponseTokenDataService';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule, FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro implements OnInit {
  Search = Search;
  registerForm!: FormGroup;
  departamentos: IDepartamento[] = [];

  constructor(private fb: FormBuilder, private auth: AuthService, private toastrservice: ToastrService) { }


  ngOnInit(): void {
    this.deptoList();
    this.registerForm = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      cedula: ['', [Validators.required, Validators.minLength(11)]],
      correo: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required, Validators.minLength(6)]],
      departamentoid: ['', Validators.required]
    });
  }

  buscarPorCedula() {
    const userData: IUserDataService = { username: 'jturbi', password: 'Brittany040238.' }
    this.auth.getTokendATA(userData).subscribe({
      next: (res: IResponseTokenDataService) => {

        console.log(`respuesta${res.token}`)
        if (res.token != null || res.token != undefined) {
          localStorage.setItem('dataToken', res.token);
          const cedula: string = this.registerForm.get("cedula")?.value;
          // if (cedula == null || cedula == undefined) {
          //   // this.messageService.add({ severity: 'info', summary: 'Information', detail: 'Digite su numero de cédula' });
          // }

          const token = localStorage.getItem("dataToken");

          if (token) {
            if (cedula.length > 0) {
              this.auth.getUserData(cedula).subscribe({
                next: (res: ConsultaJceResponse) => {
                  if (res.nombres != null || res.nombres != undefined) {
                    this.registerForm.patchValue({
                      nombres: res.nombres,
                      apellidos: res.apellido1 + " " + res.apellido2,
                      cedula: res.cedula

                    });
                  }
                },

                error: (err: any) => console.error(err)
              });
            }
          }
        }
      },
      error: (err: any) => {
        this.toastrservice.error('everything is broken', 'Major Error', {
          timeOut: 3000,
        });
      }
    });


    // Aquí podrías llamar un servicio HTTP para traer la información
  }
  deptoList() {
    this.auth.GetDepartamentos().subscribe({
      next: (res: DataResponse<IDepartamento[]>) => {
        console.log('===>', res.data);
        if (res.success) {
          this.departamentos = res.data;
        }
      },
      error: (err: any) => console.error(err)
    });
  }

  onSubmit() {
    console.log(`datos enviados sin validar FORMULARIO==>${this.registerForm.value}`)
    const formData = JSON.stringify(this.registerForm.value);
    const data: IUserRegister = JSON.parse(formData);
    console.log(`datos enviados sin validar==>${data}`)
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }


    console.log(`datos enviados==>${formData}`)
    this.auth.registerUser(data).subscribe({
      next: (res: DataResponse<boolean>) => {

        console.log(`datos enviados2==>${formData}`)
        if (res.success) {
          this.registerForm.reset();
                this.toastrservice.success('Registro guardado', 'El usuario ha sido registrado', {
          timeOut: 3000,
        });
          console.log('Registro enviado:', res.message);
        }
      },
      error: (err: any) =>{
        this.toastrservice.error('everything is broken', 'Major Error', {
          timeOut: 3000,
        });

      }
    })


    // Aquí iría la llamada al servicio para registrar al usuario
    // this.userService.register(formData).subscribe(...)
  }

  get passwordMismatch(): boolean {
    return this.registerForm.value.contrasena !== this.registerForm.value.confirmarContrasena;
  }
}
