import { Injectable } from '@angular/core';
import { Aluno } from '../../types/types';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {

private readonly API = 'http://localhost:3000/alunos'

  constructor(private http:HttpClient) {} 

  listar():Observable<Aluno[]>{
    return this.http.get<Aluno[]>(this.API);
  }

  incluir(aluno:Aluno):Observable<Aluno>{
    return this.http.post<Aluno>(this.API, aluno);
  }

  editar(aluno:Aluno):Observable<Aluno>{
    const url = `${this.API}/${aluno.id}`;
    return this.http.put<Aluno>(url,aluno)
  }

  buscarPorId(id:any):Observable<Aluno | undefined> {
    return this.http.get<Aluno>(this.API + `/${id}`);
  } 

  excluir(id:any):Observable<Aluno>{
  return this.http.delete<Aluno>(this.API + `/${id}`);
  }


}
