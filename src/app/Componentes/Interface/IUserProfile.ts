export interface IUserProfile {
  id: number;
  nombres: string;
  apellidos: string;
  role: string;
  isActive: boolean;
  cedula: string;              // Enmascarada
  correo: string;
  departamentoId: number;
  departamentoNombre: string;
}
