using BLL;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace SurTech.Controllers
{
    public class CarritoController : Controller
    {
        private readonly CarritoBLL _carritoBLL;
        private readonly IConfiguration _Configuration;

        public CarritoController(CarritoBLL carritoBLL, IConfiguration Configuration)
        {
            _carritoBLL = carritoBLL;
            _Configuration = Configuration;
        }

        private int? GetUserIdFromCookie()
        {
            var cookie = Request.Cookies["IdUsuario"];
            if (int.TryParse(cookie, out var id)) return id;
            return null;
        }

        public override void OnActionExecuting(ActionExecutingContext context)
        {
            base.OnActionExecuting(context);
            if (GetUserIdFromCookie() == null)
            {
                context.Result = RedirectToAction("InicioSesion", "Login");
            }
        }

        public IActionResult Index()
        {
            var idUsuario = GetUserIdFromCookie().Value;
            var conexion = _Configuration.GetConnectionString("ConexionBD");

            var carrito = _carritoBLL.ObtenerCarrito(idUsuario, conexion);
            var pedidos = _carritoBLL.ObtenerCompras(idUsuario, conexion);

            ViewBag.Carrito = carrito;
            ViewBag.Pedidos = pedidos;

            return View();
        }

        [HttpPost]
        public IActionResult Agregar(int idProducto, int cantidad = 1)
        {
            var idUsuario = GetUserIdFromCookie().Value;
            var conexion = _Configuration.GetConnectionString("ConexionBD");
            _carritoBLL.Agregar(idUsuario, idProducto, cantidad, conexion);
            return Json(new { ok = true });
        }

        [HttpPost]
        public IActionResult Actualizar(int idProducto, int cantidad)
        {
            var idUsuario = GetUserIdFromCookie().Value;
            var conexion = _Configuration.GetConnectionString("ConexionBD");
            _carritoBLL.ActualizarCantidad(idUsuario, idProducto, cantidad, conexion);
            return Json(new { ok = true });
        }

        [HttpPost]
        public IActionResult Eliminar(int idProducto)
        {
            var idUsuario = GetUserIdFromCookie().Value;
            var conexion = _Configuration.GetConnectionString("ConexionBD");
            _carritoBLL.Eliminar(idUsuario, idProducto, conexion);
            return Json(new { ok = true });
        }

        [HttpPost]
        public IActionResult Confirmar()
        {
            try
            {
                var idUsuario = GetUserIdFromCookie().Value;
                var conexion = _Configuration.GetConnectionString("ConexionBD");
                var res = _carritoBLL.ConfirmarCompra(idUsuario, conexion);
                return Json(new { ok = true, idCompra = res.IdCompra, total = res.Total });
            }
            catch (Exception ex)
            {
                return Json(new { ok = false, message = ex.Message });
            }
        }

        public IActionResult Detalle(int idCompra)
        {
            var conexion = _Configuration.GetConnectionString("ConexionBD");
            var detalle = _carritoBLL.ObtenerDetalleCompra(idCompra, conexion);
            return PartialView("_DetallePedido", detalle);
        }
    }
}