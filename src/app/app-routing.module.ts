import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { View1Component } from './view1/view1.component';

const routes: Routes = [
  { path: '', component: View1Component },
  { path: 'projects', loadComponent: () => import('./projects/projects.component').then(m => m.ProjectsComponent) },
  { path: 'bio', loadComponent: () => import('./bio/bio.component').then(m => m.BioComponent) },
  { path: 'contacto', loadComponent: () => import('./contacto/contacto.component').then(m => m.ContactoComponent) },
  { path: 'resume', loadComponent: () => import('./resume/resume.component').then(m => m.ResumeComponent) },
  // Direcciones desconocidas: volver al inicio en vez de mostrar una página vacía
  { path: '**', redirectTo: '' }
];

@NgModule({
  // Las páginas se descargan aparte, en segundo plano tras la carga inicial
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
