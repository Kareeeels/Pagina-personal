import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { SobreMi } from './sobre-mi/sobre-mi';
import { Hobby } from './hobby/hobby';
import { Contacto } from './contacto/contacto';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, SobreMi, Hobby, Contacto, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mi-pagina-personal');
}
