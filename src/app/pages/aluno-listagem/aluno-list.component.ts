import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AlunoService } from '../../core/services/aluno.service';
import { Aluno } from '../../types/types';

@Component({
  selector: 'app-aluno-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aluno-list.component.html',
  styleUrl: './aluno-list.component.css'
})
export class AlunoListComponent implements OnInit { 
  alunos: Aluno[] = [];

  constructor(private service: AlunoService, private router: Router) {}

  ngOnInit() {
    this.carregarAlunos();
  }

  carregarAlunos() {
    this.service.listar().subscribe(dados => this.alunos = dados);
  }

  adicionar() {
    this.router.navigate(['/alunos/novo']);
  }

  editar(id: any) {
    if (id !== undefined && id !== null) this.router.navigate(['/alunos/editar', id]);
  }

  excluir(id: any) {
    if (id !== undefined && id !== null && confirm('Tem certeza que deseja excluir este aluno?')) {
      this.service.excluir(id).subscribe(() => this.carregarAlunos());
    }
  }
}