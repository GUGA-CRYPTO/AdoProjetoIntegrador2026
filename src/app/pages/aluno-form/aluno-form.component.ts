import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlunoService } from '../../core/services/aluno.service';
import { Aluno } from '../../types/types';

@Component({
  selector: 'app-aluno-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './aluno-form.component.html',
  styleUrl: './aluno-form.component.css'
})
export class AlunoFormComponent {
  titulo = 'Cadastro de Alunos';
  textoBotaoSubmit = 'Cadastrar';
  alunoId?: any;

  aluno: Aluno = {} as Aluno;

  constructor(
    private service: AlunoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
  
      this.alunoId = isNaN(Number(idParam)) ? idParam : Number(idParam);
      this.titulo = 'Alteração de Alunos';
      this.textoBotaoSubmit = 'Alterar';

      this.service.buscarPorId(this.alunoId).subscribe((aluno) => {
        if (aluno) {
          this.aluno.id = aluno.id;
          this.aluno.ra = aluno.ra;
          this.aluno.nome = aluno.nome;
          this.aluno.cep = aluno.cep;
          this.aluno.nota01 = aluno.nota01;
          this.aluno.nota02 = aluno.nota02;
        }
      });
    }
  }


  submeter() {
    
    if (this.aluno.nota01 < 0 || this.aluno.nota01 > 10) {
      alert('Nota 1 deve ser entre 0 e 10');
      return;
    }
    if (this.aluno.nota02 < 0 || this.aluno.nota02 > 10) {
      alert('Nota 2 deve ser entre 0 e 10');
      return;
    }

    
    if (this.aluno.id && !isNaN(Number(this.aluno.id))) {
      this.aluno.id = Number(this.aluno.id);
    }

    if (this.alunoId) {
      this.aluno.id = this.alunoId; 
      this.service.editar(this.aluno).subscribe(() => {
        this.router.navigate(['/alunos']);
      });
    } else {
      this.service.incluir(this.aluno).subscribe(() => {
        this.router.navigate(['/alunos']);
      });
    }
  }

  cancelar() {
    this.router.navigate(['/alunos']);
  }
}
