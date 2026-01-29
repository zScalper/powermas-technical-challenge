namespace PowerMas.API.Models
{
    public class Beneficiario
    {
        public int Id { get; set; }
        public string Nombres { get; set; } = string.Empty;
        public string Apellidos { get; set; } = string.Empty;
        public int DocumentoIdentidadId { get; set; }
        public string NumeroDocumento { get; set; } = string.Empty;
        public DateTime FechaNacimiento { get; set; }
        public char Sexo { get; set; }

        // Propiedad extendida (DTO pattern implícito):
        // Sirve para mostrar "DNI" o "PAS" en la lista sin hacer otra consulta.
        public string? TipoDocumento { get; set; }
    }
}
