using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    // Contexto de base de datos para Entity Framework
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Tabla de clientes
        public DbSet<csClientes> Clientes { get; set; }
    }
}
