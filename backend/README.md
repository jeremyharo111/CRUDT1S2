# API REST - CRUD Clientes

## Endpoints

| Metodo | Endpoint           | Descripcion                |
| ------ | ------------------ | -------------------------- |
| GET    | /api/Clientes      | Obtener todos los clientes |
| GET    | /api/Clientes/{id} | Obtener cliente por ID     |
| POST   | /api/Clientes      | Crear nuevo cliente        |
| PUT    | /api/Clientes/{id} | Actualizar cliente         |
| DELETE | /api/Clientes/{id} | Eliminar cliente           |

## Peticiones HTTP

### Obtener todos los clientes

```
GET https://localhost:7253/api/Clientes
```

### Obtener cliente por ID

```
GET https://localhost:7253/api/Clientes/1
```

### Crear cliente

```
POST https://localhost:7253/api/Clientes
Content-Type: application/json

{
  "tipO_DOCUMENTO": "CEDULA",
  "identificacion": "0912345678",
  "nombres": "Juan Carlos",
  "apellidos": "Perez Lopez",
  "correo": "juan@email.com",
  "telf": "0991234567",
  "direccioN_DOMICILIO": "Av. Principal 123"
}
```

### Actualizar cliente

```
PUT https://localhost:7253/api/Clientes/1
Content-Type: application/json

{
  "iD_CLIENTE": 1,
  "tipO_DOCUMENTO": "CEDULA",
  "identificacion": "0912345678",
  "nombres": "Juan Carlos",
  "apellidos": "Perez Lopez",
  "correo": "juan.nuevo@email.com",
  "telf": "0991234567",
  "direccioN_DOMICILIO": "Nueva Direccion 456"
}
```

### Eliminar cliente

```
DELETE https://localhost:7253/api/Clientes/1
```

## Ejecutar

```
cd backend
dotnet run
```

Swagger UI disponible en: https://localhost:7253
