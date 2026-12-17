import { Component, computed, inject, signal } from '@angular/core';
import { EventSecretaria } from '../../../services/event-secretaria';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [],
  selector: 'app-secretaria-tabla',
  styleUrl: './secretaria-tabla.scss',
  templateUrl: './secretaria-tabla.html',
})
export class SecretariaTabla {

  evenSecretaria =  inject(EventSecretaria)

  // Obtener clientes y convertir Observable en Signal
  secretarias = toSignal(this.evenSecretaria.getAll(), {
    initialValue: []
  });

  // Configuración de paginación
  pageSize = 5;

  // Página actual
  pageNumber = signal(1);

  // Total de clientes
  totalItems = computed(() => this.secretarias().length);

  // Total de páginas
  totalPages = computed(() =>
    Math.ceil(this.totalItems() / this.pageSize)
  );

  // Página actual válida
  currentPage = computed(() =>
    Math.min(this.pageNumber(), Math.max(1, this.totalPages()))
  );

  // Índice inicial de los registros
  startItem = computed(() =>
    this.totalItems() === 0
      ? 0
      : (this.currentPage() - 1) * this.pageSize + 1
  );

  // Índice final de los registros
  endItem = computed(() =>
    Math.min(
      this.currentPage() * this.pageSize,
      this.totalItems()
    )
  );

  // Clientes correspondientes a la página actual
  paginatedClients = computed(() => {

    const startIndex = (this.currentPage() - 1) * this.pageSize;

    const endIndex = startIndex + this.pageSize;

    return this.secretarias().slice(startIndex, endIndex);

  });

  // Generar números de páginas
  pageNumbers = computed(() =>
    Array.from(
      { length: this.totalPages() },
      (_, index) => index + 1
    )
  );

  // Ir a una página específica
  goToPage(page: number): void {

    if (page >= 1 && page <= this.totalPages()) {
      this.pageNumber.set(page);
    }

  }

  // Página anterior
  previousPage(): void {

    this.goToPage(this.currentPage() - 1);

  }

  // Página siguiente
  nextPage(): void {

    this.goToPage(this.currentPage() + 1);

  }
}
