using BLL;
using DAL;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddScoped<LoginBLL>();
builder.Services.AddScoped<LoginDAL>();
builder.Services.AddScoped<CategoriaBLL>();
builder.Services.AddScoped<CategoriaDAL>();
builder.Services.AddScoped<AdUsuarioBLL>();
builder.Services.AddScoped<AdUsuarioDAL>();
builder.Services.AddScoped<AdProductoBLL>();
builder.Services.AddScoped<AdProductoDAL>();
builder.Services.AddScoped<CarritoBLL>();
builder.Services.AddScoped<CarritoDAL>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Login}/{action=InicioSesion}/{id?}");

app.Run();
