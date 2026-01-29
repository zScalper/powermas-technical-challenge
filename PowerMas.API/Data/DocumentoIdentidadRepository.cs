using System.Data;
using Microsoft.Data.SqlClient;
using PowerMas.API.Models;

namespace PowerMas.API.Data
{
    public class DocumentoIdentidadRepository
    {
        private readonly string _connectionString;

        public DocumentoIdentidadRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection")!;
        }

        public async Task<List<DocumentoIdentidad>> ObtenerTodos()
        {
            var lista = new List<DocumentoIdentidad>();

            using (var conexion = new SqlConnection(_connectionString))
            {
                await conexion.OpenAsync();
                // Llamamos al SP ya creado en SQL Server
                using (var comando = new SqlCommand("sp_ListarDocumentosIdentidad", conexion))
                {
                    comando.CommandType = CommandType.StoredProcedure;
                    using (var lector = await comando.ExecuteReaderAsync())
                    {
                        while (await lector.ReadAsync())
                        {
                            lista.Add(new DocumentoIdentidad
                            {
                                Id = Convert.ToInt32(lector["Id"]),
                                Nombre = lector["Nombre"].ToString()!,
                                Abreviatura = lector["Abreviatura"].ToString()!,
                                Pais = lector["Pais"].ToString()!,
                                Longitud = Convert.ToInt32(lector["Longitud"]),
                                SoloNumeros = Convert.ToBoolean(lector["SoloNumeros"])
                            });
                        }
                    }
                }
            }
            return lista;
        }
    }
}
