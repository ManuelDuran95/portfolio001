import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE } from './resume.data';

@Component({
  selector: 'app-resume',
  imports: [DatePipe],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class ResumeComponent {
  readonly experiencia = EXPERIENCE;
}
