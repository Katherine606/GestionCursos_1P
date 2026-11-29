import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the course management title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Gestión de Cursos');
  });

  it('adds a course to the list', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const nombre = page.querySelector<HTMLInputElement>('#nombreCurso')!;
    const docente = page.querySelector<HTMLInputElement>('#docenteCurso')!;

    nombre.value = 'Angular';
    nombre.dispatchEvent(new Event('input'));
    docente.value = 'Ana';
    docente.dispatchEvent(new Event('input'));
    page.querySelector<HTMLButtonElement>('app-course-form button')!.click();
    await fixture.whenStable();

    const rows = page.querySelectorAll('app-course-list tbody tr');
    expect(rows.length).toBe(4);
    expect(rows[3].textContent).toContain('Angular');
    expect(rows[3].textContent).toContain('Ana');
  });
});
