using BLL;
using Entities;
using Microsoft.AspNetCore.Mvc;

public class AdminController : Controller
{
    private readonly AdUsuarioBLL _adUsuarioBLL;
    private readonly AdProductoBLL _adProductoBLL;
    private readonly CarritoBLL _carritoBLL; 
    private readonly IConfiguration _configuration;
    private readonly IWebHostEnvironment _env;

    public AdminController(
        AdUsuarioBLL adUsuarioBLL,
        AdProductoBLL adProductoBLL,
        CarritoBLL carritoBLL,
        IConfiguration configuration,
        IWebHostEnvironment env)
    {
        _adUsuarioBLL = adUsuarioBLL;
        _adProductoBLL = adProductoBLL;
        _carritoBLL = carritoBLL;
        _configuration = configuration;
        _env = env;
    }


    public IActionResult GestionProductos()
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        var ViMo = new ViewModelProductos
        {
            Productos = _adProductoBLL.ObtenerProductos(conexion),
            Categorias = _adProductoBLL.ObtenerCategorias(conexion)
        };
        return View(ViMo); 
    }
    public IActionResult GestionUsuarios()
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        var usuarios = _adUsuarioBLL.ObtenerUsuarios(conexion);
        var roles = _adUsuarioBLL.ObtenerRoles(conexion);

        var ViMo = new ViewModelUsuarios
        {
            Usuarios = usuarios ?? new List<Usuarios>(),
            Roles = roles ?? new List<Roles>()
        };
        return View(ViMo);
    }

    public IActionResult Productos()
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        var productos = _adProductoBLL.ObtenerProductos(conexion) ?? new List<Productos>();
        return View(productos); 
    }

  
    public IActionResult PedidosGlobales()
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        var pedidos = _adProductoBLL.AdminObtenerPedidos(conexion) ?? new List<PedidoAdmin>();
        return View(pedidos); 
    }

    [HttpGet]
    public IActionResult DetallePedido(int idCompra)
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        var detalle = _carritoBLL.ObtenerDetalleCompra(idCompra, conexion) ?? new List<DetalleCompra>();
        return PartialView("~/Views/Carrito/_DetallePedido.cshtml", detalle);
    }

    [HttpPost]
    public IActionResult CambiarEstado(int idCompra, string nuevoEstado)
    {
        if (idCompra <= 0 || string.IsNullOrWhiteSpace(nuevoEstado))
            return Json(new { ok = false, message = "Parámetros inválidos." });

        try
        {
            var conexion = _configuration.GetConnectionString("ConexionBD");
            _adProductoBLL.AdminCambiarEstadoPedido(idCompra, nuevoEstado, conexion);
            return Json(new { ok = true });
        }
        catch (Exception ex)
        {
            return Json(new { ok = false, message = ex.Message });
        }
    }

  
    [HttpPost]
    public IActionResult RegistrarUsuario(Usuarios usuario)
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        _adUsuarioBLL.RegistrarUsuario(usuario, conexion);
        TempData["Mensaje"] = "Usuario registrado exitosamente ✅";
        TempData["Tipo"] = "success";
        return RedirectToAction("GestionUsuarios");
    }

    [HttpPost]
    public IActionResult EditarUsuario(Usuarios usuario)
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        _adUsuarioBLL.EditarUsuario(usuario, conexion);
        TempData["Mensaje"] = "Usuario editado correctamente ✏️";
        TempData["Tipo"] = "info";
        return RedirectToAction("GestionUsuarios");
    }

    [HttpPost]
    public IActionResult EliminarUsuario(int id)
    {
        var conexion = _configuration.GetConnectionString("ConexionBD");
        _adUsuarioBLL.EliminarUsuario(id, conexion);
        TempData["Mensaje"] = "Usuario eliminado exitosamente 🗑️";
        TempData["Tipo"] = "warning";
        return RedirectToAction("GestionUsuarios");
    }

  

    [HttpPost]
    public IActionResult RegistrarProducto(Productos p, IFormFile? ImagenFile)
    {
        try
        {
            var conexion = _configuration.GetConnectionString("ConexionBD");

            if (ImagenFile != null && ImagenFile.Length > 0)
                p.ImagenUrl = GuardarImagen(ImagenFile);

            _adProductoBLL.RegistrarProducto(p, conexion);
            return Json(new { success = true, message = "Producto registrado correctamente." });
        }
        catch (Exception ex)
        {
            return Json(new { success = false, message = $"Error: {ex.Message}" });
        }
    }

    [HttpPost]
    public IActionResult EditarProducto(Productos p, IFormFile? ImagenFile)
    {
        try
        {
            var conexion = _configuration.GetConnectionString("ConexionBD");

            if (ImagenFile != null && ImagenFile.Length > 0)
                p.ImagenUrl = GuardarImagen(ImagenFile);

            _adProductoBLL.EditarProducto(p, conexion);
            return Json(new { success = true, message = "Producto editado correctamente." });
        }
        catch (Exception ex)
        {
            return Json(new { success = false, message = $"Error: {ex.Message}" });
        }
    }

    [HttpPost]
    public IActionResult EliminarProducto(int id)
    {
        try
        {
            var conexion = _configuration.GetConnectionString("ConexionBD");
            _adProductoBLL.EliminarProducto(id, conexion);
            return Json(new { success = true, message = "Producto eliminado." });
        }
        catch (Exception ex)
        {
            return Json(new { success = false, message = $"Error: {ex.Message}" });
        }
    }

    private string GuardarImagen(IFormFile archivo)
    {
        var carpeta = Path.Combine(_env.WebRootPath, "Imagenes", "Productos");
        if (!Directory.Exists(carpeta))
            Directory.CreateDirectory(carpeta);

        var nombre = $"{Guid.NewGuid()}{Path.GetExtension(archivo.FileName)}";
        var rutaFisica = Path.Combine(carpeta, nombre);

        using (var stream = new FileStream(rutaFisica, FileMode.Create))
            archivo.CopyTo(stream); 

        return $"/Imagenes/Productos/{nombre}";
    }
}


