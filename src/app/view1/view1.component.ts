import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
// @ts-ignore
import Typewriter from 't-writer.js';

@Component({
    selector: 'app-view1',
    templateUrl: './view1.component.html',
    styleUrl: './view1.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class View1Component implements OnInit {
  readonly tecnologias = [
    'Java', 'Spring Boot', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SQL', 'Git', 'Google Cloud', 'AWS'
  ];

  ngOnInit(): void {
    const target = document.querySelector('.tw');
    const options = {
      loop: true,
      typeColor: 'var(--texto)',
      cursorColor: 'var(--texto)',
      deleteSpeed: 90
    };

    new Typewriter(target, options)
      .strings(
        600,
        $localize`:@@home.role1:Full Stack Developer`,
        $localize`:@@home.role2:Web Developer`,
        $localize`:@@home.role3:Professional Coder`,
        $localize`:@@home.role4:Java Developer`,
        $localize`:@@home.role5:Angular Dev`,
        $localize`:@@home.role6:DevOps Engineer`
      )
      .start();
  }
}
