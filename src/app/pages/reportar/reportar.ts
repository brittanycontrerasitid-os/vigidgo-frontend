import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReportesService } from '../../services/reportes';

@Component({
  selector: 'app-reportar',
  imports: [FormsModule],
  templateUrl: './reportar.html',
  styleUrl: './reportar.css',
})
export class Reportar {
  private reportesService = inject(ReportesService);

  reporte = {
    tipo: 'Robo o asalto',
    gravedad: 'Media',
    zona: 'Oriente',
    direccion: '',
    descripcion: '',
  };

  folio = signal('');
  error = signal('');

  enviar() {
    this.error.set('');
    this.reportesService.enviarReporte(this.reporte).subscribe({
      next: (resp: any) => this.folio.set(resp.folio),
      error: () => this.error.set('No se pudo enviar el reporte'),
    });
  }

  otroReporte() {
    this.folio.set('');
    this.reporte.direccion = '';
    this.reporte.descripcion = '';
  }
}