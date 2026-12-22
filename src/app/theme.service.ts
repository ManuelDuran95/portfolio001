import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

export type Tema = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly raiz = inject(DOCUMENT).documentElement;

  // El valor inicial lo pone el script de index.html
  readonly tema = signal<Tema>(this.raiz.dataset['theme'] === 'light' ? 'light' : 'dark');

  alternar() {
    const tema = this.tema() === 'dark' ? 'light' : 'dark';
    this.tema.set(tema);
    this.raiz.dataset['theme'] = tema;
    try {
      localStorage.setItem('theme', tema);
    } catch {
      // Almacenamiento bloqueado: el tema dura solo esta visita
    }
  }
}
