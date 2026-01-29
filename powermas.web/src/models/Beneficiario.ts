export interface Beneficiario {
    id?: number; 
    nombres: string;
    apellidos: string;
    documentoIdentidadId: number;
    numeroDocumento: string;
    fechaNacimiento: string; 
    sexo: 'M' | 'F';
    
    // Propiedad de solo lectura (DTO) para mostrar en tablas
    tipoDocumento?: string; 
}