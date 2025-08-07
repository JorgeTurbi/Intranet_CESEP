// src/app/Model/communication-category.model.ts
export interface CommunicationCategory {
  id?: string;            // Identificador único
  title: string;         // Nombre de la categoría (ej: "Avisos", "Eventos")
  description?: string;  // Descripción opcional
  color?: string;        // Color opcional para diferenciar la categoría
  icon?: string;         // Nombre del ícono (puede usarse con lucide-angular)
  createdAt: Date;       // Fecha de creación
  isActive: boolean;     // Estado
}
