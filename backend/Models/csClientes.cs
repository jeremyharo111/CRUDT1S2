using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models
{
    // Modelo cliente
    [Table("tbClientes")]
    public class csClientes
    {
        // Identificador único del cliente
        [Key]
        public int ID_CLIENTE { get; set; }

        // Tipo de documento de identidad
        [Required]
        [StringLength(20)]
        public string TIPO_DOCUMENTO { get; set; } = string.Empty;

        // Número de identificación del cliente
        [Required]
        [StringLength(13)]
        public string IDENTIFICACION { get; set; } = string.Empty;

        // Nombres del cliente
        [Required]
        [StringLength(200)]
        public string NOMBRES { get; set; } = string.Empty;

        // Apellidos del cliente
        [Required]
        [StringLength(200)]
        public string APELLIDOS { get; set; } = string.Empty;

        // Correo electrónico del cliente
        [Required]
        [StringLength(100)]
        public string CORREO { get; set; } = string.Empty;

        // Teléfono del cliente
        [Required]
        [StringLength(10)]
        public string TELF { get; set; } = string.Empty;

        // Dirección de domicilio del cliente
        [StringLength(200)]
        public string? DIRECCION_DOMICILIO { get; set; }

        // Fecha de nacimiento del cliente
        [Required]
        public DateOnly FECHA_NACIMIENTO { get; set; }

        // Fecha de registro del cliente (se asigna automáticamente)
        public DateTime F_REGISTRO { get; set; } = DateTime.Now;

        // Estado del cliente (true = activo, false = inactivo)
        public bool ESTADO { get; set; } = true;
    }
}
