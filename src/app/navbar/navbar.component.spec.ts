import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterModule, provideRouter } from '@angular/router';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  const raiz = document.documentElement;
  let guardado: string | null;

  beforeEach(() => {
    guardado = localStorage.getItem('theme');
    raiz.dataset['theme'] = 'dark';
  });

  afterEach(() => {
    delete raiz.dataset['theme'];
    guardado === null ? localStorage.removeItem('theme') : localStorage.setItem('theme', guardado);
  });

  function crear(locale: string): HTMLElement {
    TestBed.configureTestingModule({
      imports: [RouterModule],
      declarations: [NavbarComponent],
      providers: [provideRouter([]), { provide: LOCALE_ID, useValue: locale }]
    });
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.autoDetectChanges();
    return fixture.nativeElement;
  }

  it('should switch the theme and remember it', () => {
    const el = crear('en-US');
    el.querySelector<HTMLElement>('.tema')!.click();
    expect(raiz.dataset['theme']).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    el.querySelector<HTMLElement>('.tema')!.click();
    expect(raiz.dataset['theme']).toBe('dark');
  });

  it('should link to the same page in the other language', () => {
    expect(crear('en-US').querySelector('.idioma')!.getAttribute('href')).toBe('/es/');
    TestBed.resetTestingModule();
    expect(crear('es').querySelector('.idioma')!.getAttribute('href')).toBe('/');
  });
});
