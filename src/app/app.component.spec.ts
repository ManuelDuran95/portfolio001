import { TestBed } from '@angular/core/testing';
import { RouterModule, provideRouter } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { AppComponent } from './app.component';
import { FooterComponent } from './footer/footer.component';
import { NavbarComponent } from './navbar/navbar.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule, NgxSpinnerModule],
      declarations: [AppComponent, NavbarComponent, FooterComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the navbar links and the footer', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('nav a')).map(a => a.getAttribute('href'));
    expect(links).toEqual(['/', '/projects', '/bio', '/resume', '/contacto']);
    expect(compiled.querySelector('footer')?.textContent).toContain('Manuel Durán');
  });

  it('should open the mobile menu and close it with Escape, a link or an outside click', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const boton = el.querySelector<HTMLButtonElement>('.boton-menu')!;
    const cierres = [
      () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })),
      () => el.querySelector<HTMLElement>('nav a')!.click(),
      () => document.body.click()
    ];
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    for (const cerrar of cierres) {
      boton.click();
      fixture.detectChanges();
      expect(boton.getAttribute('aria-expanded')).toBe('true');
      cerrar();
      fixture.detectChanges();
      expect(boton.getAttribute('aria-expanded')).toBe('false');
    }
  });
});
