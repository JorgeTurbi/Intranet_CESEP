import { Component, OnInit } from '@angular/core';
import { NewsItem } from '../Interface/NewsItem';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, Eye, MessageCircle, Share, Plus, Calendar } from 'lucide-angular';
import { ICategoria } from '../Interface/ICategoria';
import { DataResponse } from '../Interface/DataResponse';
import { AuthService } from '../../Services/auth-service';
import { ToastrService } from 'ngx-toastr';
import { IUserProfile } from '../Interface/IUserProfile';

@Component({
  selector: 'app-comunicaciones-componenet',
  imports: [CommonModule, RouterModule, LucideAngularModule, ReactiveFormsModule, FormsModule],
  templateUrl: './comunicaciones-componenet.html',
  styleUrl: './comunicaciones-componenet.css'
})
export class ComunicacionesComponenet implements OnInit {
  Eye = Eye;
  MessageCircle = MessageCircle;
  Share = Share;
  Plus = Plus;
  Calendar = Calendar;
  createForm!: FormGroup;
  userId: number = 0;
  news: NewsItem[] =[];
  isLogin=false;
  currentPage = 1;

itemsPerPage = 1;
  //  [
  //   {
  //     id: 1,
  //     userId: this.userId,
  //     title: '¡Aún estás a tiempo de participar en el curso sobre Corresponsabilidad de los Cuidados!',
  //     content:
  //       'Continúa disponible el curso virtual, autodirigido y gratuito sobre Corresponsabilidad de los Cuidados para la Sostenibilidad de la Vida, impartido por el Ministerio de la Mujer, como parte de nuestro compromiso con la equidad de género.',
  //     category: 'Comunicación Interna',
  //     author: 'Comunicación Interna',
  //     date: '15/07/2025',
  //     image: '/curso.png',
  //   },
  // ];



  isCreateOpen = false;
  searchTerm = '';
  selectedCategory = 'all';

  categories: ICategoria[] = [];
  /**
   *
   */
  constructor(private fb: FormBuilder, private auth: AuthService, private toast: ToastrService) { }
  ngOnInit(): void {
    this.isLogin= this.auth.isLogin();
    this.listComunicaciones();
    const dato = this.auth.getClave('perfil');
    const perfilUsaurio: IUserProfile = JSON.parse(dato!);
    if (perfilUsaurio) {
      this.userId = perfilUsaurio.id;
    }

    this.getList();

    this.createForm = this.fb.group({
      title: ['', Validators.required],
      category: ['', Validators.required],
      content: ['', Validators.required],
      image: [''],
    });


  }

  listComunicaciones() {
    this.auth.getListComunicaciones().subscribe({
      next: (res: DataResponse<NewsItem[]>) => {
        if (res.success) {
          this.news = res.data;
        }
        else {
          this.toast.error("Error listando las comunicaciones", "Comunicación", {
            timeOut: 3000
          });
        }
      },
      error: (err: any) => {
        this.toast.error("Error listando las categorias", "Comunicación", {
          timeOut: 3000
        });
      }
    });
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

  // get filteredNews(): NewsItem[] {
  //   return this.news.filter((item) => {
  //     const matchesSearch =
  //       item.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
  //       item.content.toLowerCase().includes(this.searchTerm.toLowerCase());
  //     const matchesCategory = this.selectedCategory === 'all' || item.category === this.selectedCategory;
  //     return matchesSearch && matchesCategory;
  //   });
  // }

  get filteredNews(): NewsItem[] {
  // 1. Filtrar por búsqueda y categoría
  const filtered = this.news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(this.searchTerm.toLowerCase());

    const matchesCategory =
      this.selectedCategory === 'all' || item.category === this.selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // 2. Aplicar paginación (solo en Angular)
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;

  return filtered.slice(start, end);
}

  handleCreateNews() {
    if (this.createForm.valid) {
      const newItem: NewsItem = {

        userId: this.userId,
        title: this.createForm.value.title!,
        content: this.createForm.value.content!,
        category: this.createForm.value.category!,
        author: 'Comunicación Interna',
        date: new Date().toLocaleDateString(),
        image: this.createForm.value.image || undefined,
      };
    this.auth.addComunicacion(newItem).subscribe({
      next: (res: DataResponse<boolean>) => {
        this.listComunicaciones();
        if (res.success) {
              this.toast.success(res.message, "Comunicación", {
            timeOut: 3000
          });
        }
        else {
          this.toast.error(res.message, "Comunicación", {
            timeOut: 3000
          });
        }
      },
      error: (err: any) => {
        this.toast.error(err.message, "Comunicación", {
          timeOut: 3000
        });
      }
    });


      console.log(`imprimiendo ${JSON.stringify(newItem)}`);
      // this.news.unshift(newItem);
      this.isCreateOpen = false;
      this.createForm.reset();
    }
  }

  get totalPages(): number {
  const filteredCount = this.news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(this.searchTerm.toLowerCase());

    const matchesCategory =
      this.selectedCategory === 'all' || item.category === this.selectedCategory;

    return matchesSearch && matchesCategory;
  }).length;

  return Math.ceil(filteredCount / this.itemsPerPage);
}

}
