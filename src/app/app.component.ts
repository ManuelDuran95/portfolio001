import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
// @ts-ignore
import * as AOS from 'aos';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent implements OnInit{

  ngOnInit() {
    AOS.init();
    window.addEventListener('load',AOS.refresh);
  }
  
}
