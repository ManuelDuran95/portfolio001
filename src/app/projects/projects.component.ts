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

  // Aquí y no en el HTML: i18n no aplica aria-label cuando el texto lleva variables
  etiquetaCodigo(nombre: string) {
    return $localize`:@@projects.codeLabel:View the code of ${nombre}:INTERPOLATION: on GitHub (opens in a new tab)`;
  }

  etiquetaDemo(nombre: string) {
    return $localize`:@@projects.demoLabel:View the demo of ${nombre}:INTERPOLATION: (opens in a new tab)`;
  }
}
