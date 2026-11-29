import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Curso } from '../../models/curso';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-form.html',
  styleUrl: './course-form.css',
})
export class CourseForm {
  @Output() cursoAgregado = new EventEmitter<Omit<Curso, 'id'>>();

  nombre = '';
  docente = '';
  activo = true;
  mensajeError = '';

  agregarCurso() {
    const nombre = this.nombre.trim();
    const docente = this.docente.trim();

    if (!nombre || !docente) {
      this.mensajeError = 'Ingrese el nombre del curso y el docente.';
      return;
    }

    this.cursoAgregado.emit({ nombre, docente, activo: this.activo });
    this.nombre = '';
    this.docente = '';
    this.activo = true;
    this.mensajeError = '';
  }
}
