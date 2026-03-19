import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ManutencaoService {

  private api = 'http://localhost:8080/api/manutencao';

  constructor(private http: HttpClient) {}

    salvar(data: any) {
        return this.http.post(this.api, data);
    }

    listarVeiculos() {
        return this.http.get<any[]>('http://localhost:8080/api/veiculos');
    }

    atualizar(id: number, data: any) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    deletar(id: number) {
        return this.http.delete(`${this.api}/${id}`);
    }
}