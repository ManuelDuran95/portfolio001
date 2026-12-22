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
  ngOnInit(): void {
    const target = document.querySelector('.tw');
    const options = {
      loop: true,
      typeColor: '#bbbec1',
      cursorColor: '#bbbec1',
      deleteSpeed: 90
    };

    new Typewriter(target, options)
      .strings(
        600,
        'Full Stack Developer',
        'Web Developer',
        'Professional Coder',
        'Java Developer',
        'Angular Dev',
        'DevOps Junior'
      )
      .start();
  }
}
