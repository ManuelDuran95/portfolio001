import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactoComponent } from './contacto.component';

describe('ContactoComponent', () => {
  const url = '/api/v1/sendpublicemail';
  let fixture: ComponentFixture<ContactoComponent>;
  let http: HttpTestingController;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactoComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    fixture = TestBed.createComponent(ContactoComponent);
    http = TestBed.inject(HttpTestingController);
    el = fixture.nativeElement;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  function escribir(id: string, valor: string) {
    const campo = el.querySelector<HTMLInputElement>('#' + id)!;
    campo.value = valor;
    campo.dispatchEvent(new Event('input'));
  }

  function rellenar() {
    escribir('name', ' Ana ');
    escribir('email', 'ana@example.com');
    escribir('subject', 'Hola');
    escribir('message', 'Primera línea\nsegunda');
    fixture.detectChanges();
  }

  function enviar() {
    el.querySelector<HTMLButtonElement>('button')!.click();
    fixture.detectChanges();
  }

  it('should not call the endpoint with invalid data', () => {
    rellenar();
    escribir('email', 'no-es-un-correo');
    escribir('name', '   ');
    enviar();
    http.expectNone(url);
    expect(el.textContent).toContain('Escribe un correo válido');
    expect(el.textContent).toContain('Escribe tu nombre');
  });

  it('should post the message, block double submits and clear the form', async () => {
    rellenar();
    enviar();
    expect(el.querySelector<HTMLButtonElement>('button')!.disabled).toBeTrue();
    const req = http.expectOne({ url, method: 'POST' });
    expect(req.request.body).toEqual({
      name: 'Ana', email: 'ana@example.com', subject: 'Hola', message: 'Primera línea\nsegunda'
    });
    req.flush('');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.textContent).toContain('Tu mensaje se ha enviado');
    expect(el.querySelector<HTMLInputElement>('#email')!.value).toBe('');
  });

  it('should show an error and keep the data when sending fails', () => {
    rellenar();
    enviar();
    http.expectOne(url).flush('fallo', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    expect(el.textContent).toContain('No se pudo enviar');
    expect(el.querySelector<HTMLInputElement>('#email')!.value).toBe('ana@example.com');
  });
});
