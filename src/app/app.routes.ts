import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AlunoListComponent } from './pages/aluno-listagem/aluno-list.component';
import { AlunoFormComponent } from './pages/aluno-form/aluno-form.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'alunos', component: AlunoListComponent },
  { path: 'alunos/novo', component: AlunoFormComponent },
  { path: 'alunos/editar/:id', component: AlunoFormComponent },
  { path: '**', redirectTo: '' }
]; 