import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactMessage, ContactService } from './contact.service';

type Estado = 'inicial' | 'enviando' | 'enviado' | 'error';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [FormsModule]
})
export class ContactoComponent {
  private readonly contactService = inject(ContactService);

  readonly estado = signal<Estado>('inicial');
  datos: ContactMessage = { name: '', email: '', subject: '', message: '' };

  enviarCorreo(form: NgForm) {
    if (this.estado() === 'enviando') {
      return;
    }
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.estado.set('enviando');
    this.contactService
      .send({
        name: this.datos.name.trim(),
        email: this.datos.email.trim(),
        subject: this.datos.subject.trim(),
        message: this.datos.message.trim()
      })
      .subscribe({
        next: () => {
          this.estado.set('enviado');
          form.resetForm({ name: '', email: '', subject: '', message: '' });
        },
        // Se conservan los datos para que el visitante pueda reintentar
        error: () => this.estado.set('error')
      });
  }
}
