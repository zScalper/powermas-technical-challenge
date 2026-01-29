using System.Data;
using Microsoft.Data.SqlClient;
using PowerMas.API.Models;

namespace PowerMas.API.Data
{
    public class BeneficiarioRepository
    {
        private readonly string _connectionString;

        public BeneficiarioRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection")!;
        }

        // 1. LISTAR TODOS
        public async Task<List<Beneficiario>> ObtenerTodos()
        {
            var lista = new List<Beneficiario>();
            using (var conexion = new SqlConnection(_connectionString))
            {
                await conexion.OpenAsync();
                using (var comando = new SqlCommand("sp_ListarBeneficiarios", conexion))
                {
                    comando.CommandType = CommandType.StoredProcedure;
                    using (var lector = await comando.ExecuteReaderAsync())
                    {
                        while (await lector.ReadAsync())
                        {
                            lista.Add(new Beneficiario
                            {
                                Id = Convert.ToInt32(lector["Id"]),
                                Nombres = lector["Nombres"].ToString()!,
                                Apellidos = lector["Apellidos"].ToString()!,
                                NumeroDocumento = lector["NumeroDocumento"].ToString()!,
                                FechaNacimiento = Convert.ToDateTime(lector["FechaNacimiento"]),
                                Sexo = Convert.ToChar(lector["Sexo"]),
                                TipoDocumento = lector["TipoDocumento"].ToString()
                            });
                        }
                    }
                }
            }
            return lista;
        }

        // 2. OBTENER POR ID
        public async Task<Beneficiario?> ObtenerPorId(int id)
        {
            Beneficiario? item = null;
            using (var conexion = new SqlConnection(_connectionString))
            {
                await conexion.OpenAsync();
                using (var comando = new SqlCommand("sp_ObtenerBeneficiarioPorId", conexion))
                {
                    comando.CommandType = CommandType.StoredProcedure;
                    comando.Parameters.AddWithValue("@Id", id);

                    using (var lector = await comando.ExecuteReaderAsync())
                    {
                        if (await lector.ReadAsync())
                        {
                            item = new Beneficiario
                            {
                                Id = Convert.ToInt32(lector["Id"]),
                                Nombres = lector["Nombres"].ToString()!,
                                Apellidos = lector["Apellidos"].ToString()!,
                                DocumentoIdentidadId = Convert.ToInt32(lector["DocumentoIdentidadId"]),
                                NumeroDocumento = lector["NumeroDocumento"].ToString()!,
                                FechaNacimiento = Convert.ToDateTime(lector["FechaNacimiento"]),
                                Sexo = Convert.ToChar(lector["Sexo"])
                            };
                        }
                    }
                }
            }
            return item;
        }

        // 3. REGISTRAR
        public async Task Registrar(Beneficiario obj)
        {
            using (var conexion = new SqlConnection(_connectionString))
            {
                await conexion.OpenAsync();
                using (var comando = new SqlCommand("sp_RegistrarBeneficiario", conexion))
                {
                    comando.CommandType = CommandType.StoredProcedure;
                    comando.Parameters.AddWithValue("@Nombres", obj.Nombres);
                    comando.Parameters.AddWithValue("@Apellidos", obj.Apellidos);
                    comando.Parameters.AddWithValue("@DocumentoIdentidadId", obj.DocumentoIdentidadId);
                    comando.Parameters.AddWithValue("@NumeroDocumento", obj.NumeroDocumento);
                    comando.Parameters.AddWithValue("@FechaNacimiento", obj.FechaNacimiento);
                    comando.Parameters.AddWithValue("@Sexo", obj.Sexo);
                    await comando.ExecuteNonQueryAsync();
                }
            }
        }

        // 4. ACTUALIZAR
        public async Task Actualizar(Beneficiario obj)
        {
            using (var conexion = new SqlConnection(_connectionString))
            {
                await conexion.OpenAsync();
                using (var comando = new SqlCommand("sp_ActualizarBeneficiario", conexion))
                {
                    comando.CommandType = CommandType.StoredProcedure;
                    comando.Parameters.AddWithValue("@Id", obj.Id);
                    comando.Parameters.AddWithValue("@Nombres", obj.Nombres);
                    comando.Parameters.AddWithValue("@Apellidos", obj.Apellidos);
                    comando.Parameters.AddWithValue("@DocumentoIdentidadId", obj.DocumentoIdentidadId);
                    comando.Parameters.AddWithValue("@NumeroDocumento", obj.NumeroDocumento);
                    comando.Parameters.AddWithValue("@FechaNacimiento", obj.FechaNacimiento);
                    comando.Parameters.AddWithValue("@Sexo", obj.Sexo);
                    await comando.ExecuteNonQueryAsync();
                }
            }
        }

        // 5. ELIMINAR
        public async Task Eliminar(int id)
        {
            using (var conexion = new SqlConnection(_connectionString))
            {
                await conexion.OpenAsync();
                using (var comando = new SqlCommand("sp_EliminarBeneficiario", conexion))
                {
                    comando.CommandType = CommandType.StoredProcedure;
                    comando.Parameters.AddWithValue("@Id", id);
                    await comando.ExecuteNonQueryAsync();
                }
            }
        }
    }
}