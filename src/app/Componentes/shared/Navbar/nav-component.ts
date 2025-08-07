import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LucideAngularModule, UserRoundCheck, UserPlus, LogOut, Users } from 'lucide-angular';
import { AuthService } from '../../../Services/auth-service';
import { IUserProfile } from '../../Interface/IUserProfile';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './nav-component.html',
  styleUrl: './nav-component.css'
})
export class NavComponent implements OnInit {

  LogIn = UserRoundCheck;
  UserPlus = UserPlus;
  LogOut = LogOut;
  users = Users;
  menu1 = "categoriadocumento";
  menu2 = "categoriacomunicacion";
  userPerfil: IUserProfile = {} as IUserProfile;
  @Input() user: { name: string; email: string } | null = null;
  @Input() activeTab: string = '';
  @Output() onLogout = new EventEmitter<void>();
  @Output() onTabChange = new EventEmitter<string>();
  login: boolean = false;
  showDropdown = false;

  tabs = [

    { id: 'comunicacion', label: 'Comunicación', icon: '💬', route: '/noticias' },
    { id: 'documentos', label: 'Documentos', icon: '📄', route: '/documentos' },
    { id: 'categoriacomunicacion', label: 'categorías comunicación', icon: '', route: '/comunicacioncategoria' },
    { id: 'categoriadocumento', label: 'categorías documentos', icon: '', route: '/documentocategoria' }

  ];
  /**
   *
   */
  constructor(private auth: AuthService, private router: Router) {}


  ngOnInit(): void {
    this.login = this.auth.isLogin();
    const data = this.auth.getClave('perfil');
    if (data != null) {
      this.userPerfil = JSON.parse(data);
    }
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  salir() {
    this.auth.limpiar();
    this.login = false;
    this.userPerfil = {} as IUserProfile;

    this.router.navigateByUrl('/', { skipLocationChange: true });
  }


  changeTab(tabId: string) {
    this.activeTab = tabId;
    this.onTabChange.emit(tabId);
  }
}
