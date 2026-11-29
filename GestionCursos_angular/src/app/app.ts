import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { CourseForm } from './components/course-form/course-form';
import { CourseList } from './components/course-list/course-list';
import { Footer } from './components/footer/footer';
import type { Curso } from './models/curso';

@Component({
  selector: 'app-root',
  imports: [Header, CourseForm, CourseList, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web', docente: 'María López', activo: true },
    { id: 2, nombre: 'Programación con ASP.NET Core', docente: 'Carlos Ruiz', activo: true },
    { id: 3, nombre: 'Fundamentos de Bases de Datos', docente: 'Ana Torres', activo: false },
  ];

  agregarCurso(nuevoCurso: Omit<Curso, 'id'>) {
    const siguienteId = Math.max(0, ...this.cursos.map((curso) => curso.id)) + 1;
    this.cursos = [...this.cursos, { id: siguienteId, ...nuevoCurso }];
  }
}
