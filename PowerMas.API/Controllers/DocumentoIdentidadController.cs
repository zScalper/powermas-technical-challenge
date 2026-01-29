using Microsoft.AspNetCore.Mvc;
using PowerMas.API.Data;

namespace PowerMas.API.Controllers
{
    [Route("api/[controller]")] // Ruta: api/documentoidentidad
    [ApiController]
    public class DocumentoIdentidadController : ControllerBase
    {
        private readonly DocumentoIdentidadRepository _repo;

        public DocumentoIdentidadController(DocumentoIdentidadRepository repo)
        {
            _repo = repo;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var lista = await _repo.ObtenerTodos();
                return Ok(lista);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}