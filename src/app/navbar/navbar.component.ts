import { ChangeDetectionStrategy, Component, ElementRef, LOCALE_ID, inject, signal } from '@angular/core';
import { IsActiveMatchOptions, Router } from '@angular/router';
import { ThemeService } from '../theme.service';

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
  private readonly router = inject(Router);
  private readonly esEspanol = inject(LOCALE_ID).startsWith('es');

  readonly tema = inject(ThemeService);

  // Cada idioma es un build distinto: inglés en / y español en /es/
  readonly otroIdioma = this.esEspanol
    ? { codigo: 'en', texto: 'EN', etiqueta: 'View in English' }
    : { codigo: 'es', texto: 'ES', etiqueta: 'Ver en español' };

  readonly abierto = signal(false);

  readonly enlaces = [
    { ruta: '/', texto: $localize`:@@nav.home:Home` },
    { ruta: '/projects', texto: $localize`:@@nav.projects:Projects` },
    { ruta: '/bio', texto: $localize`:@@nav.bio:Bio` },
    { ruta: '/resume', texto: $localize`:@@nav.resume:Resume` },
    { ruta: '/contacto', texto: $localize`:@@nav.contact:Contact` }
  ];

  // Ruta exacta, pero ignorando parámetros como ?fbclid=...
  readonly coincidencia: IsActiveMatchOptions = {
    paths: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
    fragment: 'ignored'
  };

  get enlaceOtroIdioma() {
    return this.esEspanol ? this.router.url : '/es' + this.router.url;
  }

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
