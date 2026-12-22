import { TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects.component';
import { PROJECTS } from './projects.data';

describe('ProjectsComponent', () => {
  it('should render one card per project linking to its code', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const cards = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.proyecto'));
    expect(cards.map(c => c.querySelector('h2')!.textContent)).toEqual(PROJECTS.map(p => p.nombre));
    expect(cards.map(c => c.querySelector('a')!.getAttribute('href'))).toEqual(PROJECTS.map(p => p.codigo));
    cards.forEach((c, i) => expect(c.querySelector('a')!.getAttribute('aria-label')).toContain(PROJECTS[i].nombre));
  });
});
