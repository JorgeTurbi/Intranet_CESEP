import { Routes } from '@angular/router';
import { LayoutComponent } from './Componentes/Layout/layout-component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./Componentes/Auth/login').then(a => a.Login)
  },
    {
    path: 'register',
    loadComponent: () => import('./Componentes/Auth/Register/registro').then(a=>a.Registro)
  },
  {
    path: '',
    component: LayoutComponent,
    children: [

      {
        path:'noticias',
        loadComponent:()=>import('./Componentes/Comunicaciones/comunicaciones-componenet').then(a=>a.ComunicacionesComponenet)

      },
        {
        path:'comunicacioncategoria',
        loadComponent:()=>import('./Componentes/Categories/communication-categories-component/communication-categories-component').then(a=>a.CommunicationCategoriesComponent)

      },
         {
        path:'documentos',
        loadComponent:()=>import('./Componentes/Documentaciones/documentos-componenet').then(a=>a.DocumentosComponenet)

      },
           {
        path:'documentocategoria',
        loadComponent:()=>import('./Componentes/Categories/document-categories-component/document-categories-component').then(a=>a.DocumentCategoriesComponent)

      },
        { path: '**', redirectTo: 'noticias', pathMatch: 'full' }
    ]
  }
];
