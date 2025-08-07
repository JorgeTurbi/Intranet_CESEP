export interface IDocumentoDto {
    id?: number; // Opcional si es generado automáticamente
  userId: number;
  nombre: string;
  categoriaId: number;
  departamentoId: number;
  documento: File; // En Angular usamos File para IFormFile
}
