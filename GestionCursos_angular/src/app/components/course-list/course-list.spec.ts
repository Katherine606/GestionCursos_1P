import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseList } from './course-list';

describe('CourseList', () => {
  let component: CourseList;
  let fixture: ComponentFixture<CourseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseList],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('toggles a course active state', () => {
    const curso = { id: 1, nombre: 'Angular', docente: 'Ana', activo: true };

    component.cambiarEstado(curso);

    expect(curso.activo).toBe(false);
  });
});
