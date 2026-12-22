import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { IsActiveMatchOptions } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
  host: {
    '(document:keydown.escape)': 'cerrar()',
    '(document:click)': 'cerrarSiEsFuera($event)'
  }
})
export class NavbarComponent {
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  readonly abierto = signal(false);

  readonly enlaces = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/projects', texto: 'Proyectos' },
    { ruta: '/bio', texto: 'Bio' },
    { ruta: '/resume', texto: 'Resume' },
    { ruta: '/contacto', texto: 'Contacto' }
  ];

  // Ruta exacta, pero ignorando parámetros como ?fbclid=...
  readonly coincidencia: IsActiveMatchOptions = {
    paths: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
    fragment: 'ignored'
  };

  alternar() {
    this.abierto.update(abierto => !abierto);
  }

  cerrar() {
    this.abierto.set(false);
  }

  cerrarSiEsFuera(event: Event) {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.cerrar();
    }
  }
}
