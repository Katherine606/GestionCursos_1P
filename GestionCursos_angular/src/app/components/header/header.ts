import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  titulo = 'Gestión de Cursos';
  descripcion = 'Sistema web de gestión de cursos';
  asignatura = 'Desarrollo de Aplicaciones Web Avanzado';
}
