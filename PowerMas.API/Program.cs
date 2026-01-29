using PowerMas.API.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. ZONA DE SERVICIOS (INYECCIÓN DE DEPENDENCIAS)

builder.Services.AddControllers();

// Configuración de Swagger / OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Inyección de Repositorios
builder.Services.AddScoped<BeneficiarioRepository>();
builder.Services.AddScoped<DocumentoIdentidadRepository>();

// Configuración de CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("NuevaPolitica", app =>
    {
        app.AllowAnyOrigin()
           .AllowAnyHeader()
           .AllowAnyMethod();
    });
});

// 2. CONSTRUCCIÓN DE LA APP
var app = builder.Build();

// 3. PIPELINE DE PETICIONES (MIDDLEWARE)

// Configuración para entorno de desarrollo
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("NuevaPolitica");

app.UseAuthorization();

app.MapControllers();

app.Run();