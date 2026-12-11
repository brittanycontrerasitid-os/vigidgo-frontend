import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private api = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  enviarReporte(datos: any) {
    return this.http.post(`${this.api}/reportes`, datos);
  }

  obtenerReportes() {
    return this.http.get<any[]>(`${this.api}/reportes`);
  }
}