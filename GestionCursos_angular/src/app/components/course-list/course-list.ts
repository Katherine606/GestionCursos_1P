import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { Curso } from '../../models/curso';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
  @Input() cursos: Curso[] = [];

  cambiarEstado(curso: Curso) {
    curso.activo = !curso.activo;
  }
}
