import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layouts/private/header/header.component';
//import { DashboardComponent } from './features/dashboard/dashboard.component';
//import { DemandeRvComponent } from './features/demande-rv/demande-rv.component';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ges-rv';
}
