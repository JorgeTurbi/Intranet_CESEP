// src/app/Model/document-category.model.ts
export interface DocumentCategory {
  id: string;             // Identificador único (UUID o string)
  name: string;           // Nombre de la categoría (ej: "Manual", "Política")
  description?: string;   // Descripción opcional de la categoría
  createdAt: Date;        // Fecha de creación
  updatedAt?: Date;       // Fecha de última actualización
  isActive: boolean;      // Estado (activa/inactiva)
}
