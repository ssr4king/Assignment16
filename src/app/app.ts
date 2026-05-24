import { Component, signal } from '@angular/core';
 import { RouterOutlet } from '@angular/router';
 import { HeaderComponent } from './header/header';
import { StudentComponent } from './student/student';
import { FooterComponent } from './footer/footer';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, StudentComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ang-app');
}
