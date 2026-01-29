# 🚀 Sistema de Gestión de Beneficiarios - PowerMas Challenge

Este repositorio contiene la solución a la prueba técnica Full Stack para el puesto de Desarrollador. El sistema permite la gestión (CRUD) de beneficiarios con validaciones condicionales dinámicas y una interfaz moderna y responsiva.

## 🛠️ Tech Stack & Arquitectura

El proyecto fue construido utilizando las últimas versiones estables y patrones de diseño modernos:

### Backend (.NET 10 Preview / .NET 9)
* **Framework:** ASP.NET Core Web API
* **Lenguaje:** C#
* **Base de Datos:** SQL Server
* **Arquitectura:** Repository Pattern + Clean Architecture Principles
* **Documentación:** Swagger / OpenAPI
* **Principios:** SOLID, RESTful API

### Frontend (React + Vite)
* **Framework:** React 18+ (Hooks, Functional Components)
* **Build Tool:** Vite (SWC)
* **Lenguaje:** TypeScript (Strict Mode)
* **Estilos:** Tailwind CSS v4 (Mobile First Design)
* **Estado & Lógica:** Custom Hooks (`useBeneficiarios`) para separación de responsabilidades.
* **UX/UI:** SweetAlert2 para feedback, Lucide React para iconos.

---

## ✨ Características Destacadas

1.  **Validación Condicional (Input Masking):**
    * El formulario valida dinámicamente según el tipo de documento.
    * *Ejemplo:* Si selecciona DNI, el input bloquea físicamente la entrada de letras y limita la longitud a 8 dígitos exactos.
2.  **Diseño Responsive (Mobile First):**
    * Interfaz optimizada para dispositivos móviles (tablas con scroll horizontal, botones táctiles).
3.  **Arquitectura Escalable:**
    * Separación clara de Servicios, Modelos y Vistas tanto en Back como en Front.

---

## ⚙️ Instrucciones de Instalación y Ejecución

### 1. Base de Datos (SQL Server)

Ejecuta el siguiente script en tu SQL Server Management Studio (SSMS) para crear la BD, Tablas y Stored Procedures necesarios:

<details>
<summary><strong>Ver Script SQL Completo (Clic para expandir)</strong></summary>

```sql
CREATE DATABASE PowerMasDB;
GO
USE PowerMasDB;
GO

-- Tablas
CREATE TABLE DocumentoIdentidad (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nombre VARCHAR(50) NOT NULL,
    Abreviatura VARCHAR(10) NOT NULL,
    Longitud INT NOT NULL,
    SoloNumeros BIT NOT NULL,
    Activo BIT DEFAULT 1
);

CREATE TABLE Beneficiario (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nombres VARCHAR(100) NOT NULL,
    Apellidos VARCHAR(100) NOT NULL,
    DocumentoIdentidadId INT FOREIGN KEY REFERENCES DocumentoIdentidad(Id),
    NumeroDocumento VARCHAR(20) NOT NULL,
    FechaNacimiento DATE NOT NULL,
    Sexo CHAR(1) NOT NULL
);
GO

-- Seed Data
INSERT INTO DocumentoIdentidad (Nombre, Abreviatura, Longitud, SoloNumeros) VALUES 
('Documento Nacional de Identidad', 'DNI', 8, 1),
('Carnet de Extranjería', 'CE', 9, 1),
('Pasaporte', 'PAS', 12, 0);
GO

-- SP para Listar Documentos
CREATE OR ALTER PROCEDURE sp_ListarDocumentosIdentidad
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Nombre, Abreviatura, Pais, Longitud, SoloNumeros 
    FROM DocumentoIdentidad 
    WHERE Activo = 1;
END
GO

-- SP para Registrar Beneficiario
CREATE OR ALTER PROCEDURE sp_RegistrarBeneficiario
    @Nombres VARCHAR(100),
    @Apellidos VARCHAR(100),
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @FechaNacimiento DATE,
    @Sexo CHAR(1)
AS
BEGIN
    SET NOCOUNT ON;
    -- Aquí podrías agregar validación extra si quisieras ser muy defensivo
    INSERT INTO Beneficiario (Nombres, Apellidos, DocumentoIdentidadId, NumeroDocumento, FechaNacimiento, Sexo)
    VALUES (@Nombres, @Apellidos, @DocumentoIdentidadId, @NumeroDocumento, @FechaNacimiento, @Sexo);
END
GO

-- SP para Listar Beneficiarios (Para el Grid del Frontend)
CREATE OR ALTER PROCEDURE sp_ListarBeneficiarios
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        B.Id, B.Nombres, B.Apellidos, B.NumeroDocumento, B.FechaNacimiento, B.Sexo,
        D.Abreviatura AS TipoDocumento
    FROM Beneficiario B
    INNER JOIN DocumentoIdentidad D ON B.DocumentoIdentidadId = D.Id;
END
GO

-- SP para OBTENER UN SOLO BENEFICIARIO (Para cargar el formulario de edición)
CREATE OR ALTER PROCEDURE sp_ObtenerBeneficiarioPorId
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT * FROM Beneficiario WHERE Id = @Id;
END
GO

-- SP para ACTUALIZAR beneficiario(EDITAR)
CREATE OR ALTER PROCEDURE sp_ActualizarBeneficiario
    @Id INT,
    @Nombres VARCHAR(100),
    @Apellidos VARCHAR(100),
    @DocumentoIdentidadId INT,
    @NumeroDocumento VARCHAR(20),
    @FechaNacimiento DATE,
    @Sexo CHAR(1)
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Beneficiario
    SET 
        Nombres = @Nombres,
        Apellidos = @Apellidos,
        DocumentoIdentidadId = @DocumentoIdentidadId,
        NumeroDocumento = @NumeroDocumento,
        FechaNacimiento = @FechaNacimiento,
        Sexo = @Sexo
    WHERE Id = @Id;
END
GO

-- SP para ELIMINAR beneficiario
CREATE OR ALTER PROCEDURE sp_EliminarBeneficiario
    @Id INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM Beneficiario WHERE Id = @Id;
END
GO
-- Nota: El sistema incluye SPs para Insertar, Actualizar, Eliminar y ObtenerPorId.
```
</details>

### 2. Ejecutar el Backend (.NET)

1. **Navega a la carpeta del servidor:**

```bash
cd PowerMas.API
```

2. **Asegúrate de que la cadena de conexión en appsettings.json apunte a tu SQL Server local:**

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=PowerMasDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

3. **Ejecuta el proyecto:**

```bash
dotnet run
```

4. **El servidor iniciará en: http://localhost:5112 (Swagger disponible en /swagger).**

### 3. Ejecutar el Frontend (React)

1. **Abre una nueva terminal y navega a la carpeta web:**

```bash
cd PowerMas.Web
```

2. **Instala las dependencias:**

```bash
npm install
```

3. **Levanta el entorno de desarrollo:**

```bash
npm npm run dev
```

4. **Abre tu navegador en: http://localhost:5173**

---

## 📸 Capturas de Pantalla

### 💻 Dashboard Principal (Desktop)
Vista general del sistema con tabla de datos, indicadores de estado y acciones CRUD.
![Dashboard Desktop](screenshots/desktop.png)
![Dashboard Desktop](screenshots/desktop2.png)

### 📱 Diseño Responsive (Mobile First)
Adaptación inteligente mediante *Scroll Horizontal* y componentes apilados para una experiencia fluida en móviles.
![Vista Móvil](screenshots/mobile.png)
![Vista Móvil](screenshots/mobile2.png)

### 🛡️ Validación Condicional (Input Masking)
El formulario detecta las reglas del documento (DNI: 8 dígitos, Pasaporte: 12 caracteres) y bloquea entradas inválidas en tiempo real.
![Validación](screenshots/validacion.png)
![Validación](screenshots/validacion2.png)
![Validación](screenshots/validacion3.png)

---

## 👨‍💻 Autor

**Jean Paul Idme Romo**
* 💼 **Rol:** Software Developer (.NET / React)
* 🔗 **LinkedIn:** [Visitar Perfil Profesional](https://www.linkedin.com/in/jean-paul-idme-romo-a67582373/)
* 📧 **Email:** idmeromojeanpaul@gmail.com

---
*Este proyecto fue desarrollado como parte de un reto técnico para demostrar competencias en desarrollo Full Stack moderno.*