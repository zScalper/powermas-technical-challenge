using Microsoft.AspNetCore.Mvc;
using PowerMas.API.Data;
using PowerMas.API.Models;

namespace PowerMas.API.Controllers
{
    [Route("api/[controller]")] // Ruta: api/beneficiario
    [ApiController]
    public class BeneficiarioController : ControllerBase
    {
        private readonly BeneficiarioRepository _repo;

        public BeneficiarioController(BeneficiarioRepository repo)
        {
            _repo = repo;
        }

        // 1. GET: api/beneficiario (Listar)
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var lista = await _repo.ObtenerTodos();
                return Ok(lista);
            }
            catch (Exception ex) { return StatusCode(500, ex.Message); }
        }

        // 2. GET: api/beneficiario/{id} (Obtener uno)
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var item = await _repo.ObtenerPorId(id);
                if (item == null) return NotFound("Beneficiario no encontrado");
                return Ok(item);
            }
            catch (Exception ex) { return StatusCode(500, ex.Message); }
        }

        // 3. POST: api/beneficiario (Crear)
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Beneficiario obj)
        {
            try
            {
                await _repo.Registrar(obj);
                return Created("api/beneficiario", new { message = "Registrado con éxito" });
            }
            catch (Exception ex) { return StatusCode(500, ex.Message); }
        }

        // 4. PUT: api/beneficiario/{id} (Editar)
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Beneficiario obj)
        {
            try
            {
                if (id != obj.Id) return BadRequest("El ID del cuerpo no coincide con la URL");

                var existente = await _repo.ObtenerPorId(id);
                if (existente == null) return NotFound("El beneficiario a editar no existe");

                await _repo.Actualizar(obj);
                return Ok(new { message = "Actualizado con éxito" });
            }
            catch (Exception ex) { return StatusCode(500, ex.Message); }
        }

        // 5. DELETE: api/beneficiario/{id} (Eliminar)
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var existente = await _repo.ObtenerPorId(id);
                if (existente == null) return NotFound("El beneficiario a eliminar no existe");

                await _repo.Eliminar(id);
                return Ok(new { message = "Eliminado con éxito" });
            }
            catch (Exception ex) { return StatusCode(500, ex.Message); }
        }
    }
}