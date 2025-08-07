import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommunicationCategory } from '../../Interface/CommunicationCategory';
import { CommonModule } from '@angular/common';
import { LucideAngularModule,Trash2,Plus } from 'lucide-angular';
import { ICategoria } from '../../Interface/ICategoria';
import { AuthService } from '../../../Services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { DataResponse } from '../../Interface/DataResponse';

@Component({
  selector: 'app-communication-categories-component',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, LucideAngularModule],
  templateUrl: './communication-categories-component.html',
  styleUrl: './communication-categories-component.css'
})
export class CommunicationCategoriesComponent implements OnInit {
categoryForm!: FormGroup;
  categories: ICategoria[] = [];
Trash2=Trash2;
Plus=Plus;
  constructor(private fb: FormBuilder, private auth:AuthService, private toast:ToastrService) {

  }
  ngOnInit(): void {
    this.getList();
          this.categoryForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      isActive: [true]
    });
  }

  addCategory() {
    if (this.categoryForm.valid) {
      const newCategory: ICategoria = {
        nombre: this.categoryForm.value.title,
        descripcion: this.categoryForm.value.description,
        tipo:"Comunicacion",
        isActive: this.categoryForm.value.isActive
      };
        this.auth.guardarCategoriaComunicacion(newCategory).subscribe({
          next: (res: DataResponse<boolean>) => {
                if (res.success) {
                  this.getList();
                       this.categoryForm.reset({ isActive: true });
                        this.toast.success("Nuev categoria agregada", "Categoria", {
                  timeOut: 3000
                });
                }
                else {
                  this.toast.error("Error creando las categoria", "Categoria", {
                    timeOut: 3000
                  });
                }
              },
              error: (err: any) => {
                this.toast.error("Error creando las categoria", "Categoria", {
                  timeOut: 3000
                });
              }
        });


    }
  }
  getList() {

    this.auth.getListCategoria().subscribe({
      next: (res: DataResponse<ICategoria[]>) => {
        if (res.success) {
          this.categories = res.data.filter(a => a.tipo === "Comunicacion");
        }
        else {
          this.toast.error("Error listando las categorias", "Lista Categoria", {
            timeOut: 3000
          });
        }
      },
      error: (err: any) => {
        this.toast.error("Error listando las categorias", "Lista Categoria", {
          timeOut: 3000
        });
      }
    });
  }
  deleteCategory(id: number) {
    this.auth.deleteCategoria(id).subscribe({
      next:(res:DataResponse<boolean>)=>{
        if (res.success) {
          this.getList();
               this.toast.success(res.message, "Categoria", {
            timeOut: 3000
          });
        }
        else{
               this.toast.error("Error intentado borrar categoria", "Categoria", {
            timeOut: 3000
          });
        }
      },
        error: (err: any) => {
          console.error(err)
        this.toast.error(err.message, "Categoria", {
          timeOut: 3000
        });
      }

    });

  }
}
