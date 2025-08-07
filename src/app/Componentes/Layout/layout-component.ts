import { Component } from '@angular/core';
import { NavComponent } from "../shared/Navbar/nav-component";
import { RouterOutlet } from '@angular/router';
import { Footer } from "../shared/navfooter/footer";


@Component({
  selector: 'app-layout-component',
  imports: [NavComponent, RouterOutlet, Footer],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.css'
})
export class LayoutComponent {

}
