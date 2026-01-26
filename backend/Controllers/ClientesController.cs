using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers
{
    // Controlador para operaciones CRUD de Clientes
    [ApiController]
    [Route("api/[controller]")]
    public class ClientesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ClientesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Clientes - Solo devuelve clientes activos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<csClientes>>> GetClientes()
        {
            return await _context.Clientes.Where(c => c.ESTADO == true).ToListAsync();
        }

        // GET: api/Clientes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<csClientes>> GetCliente(int id)
        {
            var cliente = await _context.Clientes.FindAsync(id);

            if (cliente == null)
                return NotFound();

            return cliente;
        }

        // POST: api/Clientes
        [HttpPost]
        public async Task<ActionResult<csClientes>> PostCliente(csClientes cliente)
        {
            _context.Clientes.Add(cliente);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetCliente), new { id = cliente.ID_CLIENTE }, cliente);
        }

        // PUT: api/Clientes/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCliente(int id, csClientes cliente)
        {
            if (id != cliente.ID_CLIENTE)
                return BadRequest();

            _context.Entry(cliente).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ClienteExists(id))
                    return NotFound();
                throw;
            }

            return NoContent();
        }

        // DELETE: api/Clientes/5 - Soft delete (cambia estado a inactivo)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCliente(int id)
        {
            var cliente = await _context.Clientes.FindAsync(id);
            
            if (cliente == null)
                return NotFound();

            // Soft delete: cambiar estado a inactivo en lugar de eliminar
            cliente.ESTADO = false;
            _context.Entry(cliente).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ClienteExists(int id)
        {
            return _context.Clientes.Any(e => e.ID_CLIENTE == id);
        }
    }
}
