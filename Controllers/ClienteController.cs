using BLL;
using Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace SurTech.Controllers
{
    public class ClienteController : Controller
    {
        private readonly CategoriaBLL _categoriaBLL;
        private readonly AdProductoBLL _productoBLL;  
        private readonly IConfiguration _configuration;

        public ClienteController(
            CategoriaBLL categoriaBLL,
            AdProductoBLL productoBLL,                
            IConfiguration configuration)
        {
            _categoriaBLL = categoriaBLL;
            _productoBLL = productoBLL;
            _configuration = configuration;
        }
        public override void OnActionExecuting(ActionExecutingContext context)
        {
            base.OnActionExecuting(context);

            var conexion = _configuration.GetConnectionString("ConexionBD");
            var categorias = _categoriaBLL.ObtenerCategorias(conexion);
            ViewBag.Categorias = categorias;
        }

        public IActionResult Index()
        {
            var conexion = _configuration.GetConnectionString("ConexionBD");
            var categorias = _categoriaBLL.ObtenerCategorias(conexion);
            return View(categorias);
        }

        public IActionResult Productos(int idCategoria)
        {
            var conexion = _configuration.GetConnectionString("ConexionBD");
            var productos = _productoBLL.ObtenerProductosPorCategoria(idCategoria, conexion);
            ViewBag.IdCategoria = idCategoria;
            ViewBag.NombreCategoria = productos.FirstOrDefault()?.NombreCategoria ?? "Productos";
            return View(productos);
        }

        public IActionResult Sucursales() {
           return View();
        }
        public IActionResult Contacto(){ 
            return View();
        
        } 
    }
}