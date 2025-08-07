import { Component, OnInit } from '@angular/core';
import { DocumentCategory } from '../../Interface/DocumentCategory';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Trash2, Plus } from 'lucide-angular';
import { ICategoria } from '../../Interface/ICategoria';
import { AuthService } from '../../../Services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { DataResponse } from '../../Interface/DataResponse';

@Component({
  selector: 'app-document-categories-component',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, LucideAngularModule],
  templateUrl: './document-categories-component.html',
  styleUrl: './document-categories-component.css'
})
export class DocumentCategoriesComponent implements OnInit {
  Trash2 = Trash2;
  Plus = Plus;
  categoryForm!: FormGroup;
  categories: ICategoria[] = [];

  constructor(private fb: FormBuilder, private auth: AuthService, private toast: ToastrService) { }

  ngOnInit(): void {
    this.getList();
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      isActive: [true]
    });
  }

  addCategory() {
    if (this.categoryForm.valid) {
      const newCategory: ICategoria = {
        nombre: this.categoryForm.value.name,
        descripcion: this.categoryForm.value.description,
        isActive: this.categoryForm.value.isActive,
        tipo: "Documento"
      };

      this.auth.guardarCategoriaDocumento(newCategory).subscribe({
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
    console.log(`cargando lista`)
    this.auth.getListCategoria().subscribe({
      next: (res: DataResponse<ICategoria[]>) => {
        if (res.success) {
           console.log("antes de filtrar",this.categories)
          this.categories = res.data.filter(a => a.tipo === "Documento");
          console.log(this.categories)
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


