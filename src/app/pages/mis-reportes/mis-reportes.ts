import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ReportesService } from '../../services/reportes';

@Component({
  selector: 'app-mis-reportes',
  imports: [DatePipe],
  templateUrl: './mis-reportes.html',
  styleUrl: './mis-reportes.css',
})
export class MisReportes implements OnInit {
  private reportesService = inject(ReportesService);

  reportes = signal<any[]>([]);
  error = signal('');

  ngOnInit() {
    this.reportesService.obtenerReportes().subscribe({
      next: (datos) => this.reportes.set(datos),
      error: () => this.error.set('No se pudieron cargar los reportes'),
    });
  }

  folio(id: number) {
    return 'VG-' + String(id).padStart(4, '0');
  }
}