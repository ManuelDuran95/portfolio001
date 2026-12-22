import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/sendpublicemail`;

  send(message: ContactMessage): Observable<string> {
    // 'text' acepta cualquier respuesta 2xx: vacía, texto plano o JSON
    return this.http.post(this.url, message, { responseType: 'text' });
  }
}
