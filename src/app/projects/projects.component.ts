import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from './projects.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class ProjectsComponent {
  readonly proyectos = PROJECTS;
}
