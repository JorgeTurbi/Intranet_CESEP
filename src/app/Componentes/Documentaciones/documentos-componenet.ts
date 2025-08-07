import { Component, OnInit } from '@angular/core';
import { IDocumentos } from '../Interface/Document';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { LucideAngularModule, Eye, Upload, Search } from 'lucide-angular';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../Services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { IDepartamento } from '../Interface/IDepartamento';
import { DataResponse } from '../Interface/DataResponse';
import { ICategoria } from '../Interface/ICategoria';
import { IUserProfile } from '../Interface/IUserProfile';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../Enviroments/Enviroment.prod';

@Component({
  selector: 'app-documentos-componenet',
  imports: [CommonModule, RouterModule, LucideAngularModule, FormsModule, ReactiveFormsModule],
  templateUrl: './documentos-componenet.html',
  styleUrl: './documentos-componenet.css'
})
export class DocumentosComponenet implements OnInit {
   baseUrl = environment.apiUrl;
  Upload = Upload;
  Eye = Eye;
  Search = Search;

  documents: IDocumentos[] = [];

  searchTerm = '';
  selectedCategory = 'all';
  selectedDepartment = 'all';
  isUploadOpen = false;

  categories: ICategoria[] = [];
  departments: IDepartamento[] = [];
  formDocument: FormGroup = {} as FormGroup;
  userId:number=0;
selectedDocumentUrl: SafeResourceUrl | null = null;
isPreviewOpen: boolean = false;
isLogin=false;


  /**
   *
   */
  constructor(private fb: FormBuilder, private auth: AuthService, private toast: ToastrService,  private sanitizer: DomSanitizer,private router:Router) {


  }
  ngOnInit(): void {
        this.isLogin= this.auth.isLogin();
   const dato= this.auth.getClave('perfil');
     const perfilUsaurio:IUserProfile =JSON.parse(dato!);
     if (perfilUsaurio) {
      this.userId=perfilUsaurio.id;
     }
     this.listadoDocumentos ();
    this.deptoList();
    this.getList();
    this.initForm();
  }


  initForm() {
    this.formDocument = this.fb.group({
      userid: [this.userId, Validators.required],
      documento: [null, Validators.required],
      nombre: ['', Validators.required],
      categoriaId: ['', Validators.required],
      departamentoId: ['', Validators.required]
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.formDocument.patchValue({ documento: file });
    }
  }

  listadoDocumentos ()
  {
    this.auth.getAlldocuments().subscribe({
   next: (res:DataResponse<IDocumentos[]>) => {
      if (res.success) {
        this.documents=res.data;
        this.closeUploadModal();

      } else {
        this.toast.error(res.message || 'Error al subir documento');
      }
    },
    error: (err) => {

      this.toast.error('Ocurrió un error inesperado');
    }
    });
  }

openPreview(url: string) {
  this.selectedDocumentUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  this.isPreviewOpen = true;


}

  get filteredDocuments(): IDocumentos[] {
    return this.documents.filter((doc) => {
      const matchesSearch =
        doc.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        doc.nombre.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'all' || doc.categoria === this.selectedCategory;
      const matchesDepartment =
        this.selectedDepartment === 'all' || doc.departamento.includes(this.selectedDepartment);

      return matchesSearch && matchesCategory && matchesDepartment;
    });
  }

  openUploadModal() {
    this.isUploadOpen = true;
  }

  closeUploadModal() {
    this.isUploadOpen = false;
  }

  handleUpload() {
    // Aquí iría la lógica de subida de documento
    this.isUploadOpen = false;
 if (this.formDocument.invalid) {
    this.toast.error('Completa todos los campos requeridos.');
    return;
  }

  const formValue = this.formDocument.value;
  const formData = new FormData();

  formData.append('userId', formValue.userid);
  formData.append('nombre', formValue.nombre);
  formData.append('categoriaId', formValue.categoriaId);
  formData.append('departamentoId', formValue.departamentoId);
  formData.append('documento', formValue.documento);

  this.auth.uploadDocumento(formData).subscribe({
    next: (res:DataResponse<boolean>) => {
      this.listadoDocumentos ();
      if (res.success) {
        this.toast.success('Documento subido correctamente');
        this.closeUploadModal();
        this.formDocument.reset();
      } else {
        this.toast.error(res.message || 'Error al subir documento');
      }
    },
    error: (err) => {
      console.error(err);
      this.toast.error('Ocurrió un error inesperado');
    }
  });
  }
  getList() {

    this.auth.getListCategoria().subscribe({
      next: (res: DataResponse<ICategoria[]>) => {
        if (res.success) {
          this.categories = res.data.filter(a => a.tipo === "Documento");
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
  deptoList() {
    this.auth.GetDepartamentos().subscribe({
      next: (res: DataResponse<IDepartamento[]>) => {

        if (res.success) {
          this.departments = res.data;
        }
      },
      error: (err: any) => console.error(err)
    });
  }
}
