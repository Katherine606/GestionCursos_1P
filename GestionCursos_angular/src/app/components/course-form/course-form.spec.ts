import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseForm } from './course-form';

describe('CourseForm', () => {
  let component: CourseForm;
  let fixture: ComponentFixture<CourseForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('requires both the course name and teacher', () => {
    component.nombre = '   ';
    component.docente = 'Ana';

    component.agregarCurso();

    expect(component.mensajeError).toBeTruthy();
  });

  it('emits trimmed course details and resets the form', () => {
    let emitted: { nombre: string; docente: string; activo: boolean } | undefined;
    component.cursoAgregado.subscribe((curso) => (emitted = curso));
    component.nombre = '  Angular  ';
    component.docente = '  Ana  ';
    component.activo = false;

    component.agregarCurso();

    expect(emitted).toEqual({ nombre: 'Angular', docente: 'Ana', activo: false });
    expect(component.nombre).toBe('');
    expect(component.docente).toBe('');
    expect(component.activo).toBe(true);
  });
});
