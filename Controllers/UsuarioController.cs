using Microsoft.AspNetCore.Mvc;
using Entities;

namespace SurTech.Controllers
{
    public class UsuarioController : Controller
    {
        private readonly AdUsuarioBLL _usuarios;
        private readonly IConfiguration _Configuration;

        public UsuarioController(AdUsuarioBLL usuarios, IConfiguration Configuration)
        {
            _usuarios = usuarios;
            _Configuration = Configuration;
        }

        private int? GetUserIdFromCookie()
        {
            var cookie = Request.Cookies["IdUsuario"];
            return int.TryParse(cookie, out var id) ? id : (int?)null;
        }

        [HttpGet]
        public IActionResult EditarPerfil()
        {
            var id = GetUserIdFromCookie();
            if (id == null) return RedirectToAction("InicioSesion", "Login");

            var conexion = _Configuration.GetConnectionString("ConexionBD");
            var u = _usuarios.ObtenerUsuarioPorId(id.Value, conexion);
            if (u == null) return RedirectToAction("InicioSesion", "Login");

            var vm = new EditarPerfil
            {
                NombreUsuario = u.NombreUsuario,
                CorreoUsuario = u.CorreoUsuario
            };
            return View(vm);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult EditarPerfil(EditarPerfil vm)
        {
            var id = GetUserIdFromCookie();
            if (id == null) return RedirectToAction("InicioSesion", "Login");
            if (!ModelState.IsValid) return View(vm);

            try
            {
                var conexion = _Configuration.GetConnectionString("ConexionBD");
                _usuarios.ActualizarPerfilUsuario(id.Value, vm.NombreUsuario!, vm.CorreoUsuario!, vm.NuevaContrasena, conexion);
                TempData["PerfilOk"] = "Perfil actualizado.";
                return RedirectToAction(nameof(EditarPerfil));
            }
            catch (Exception ex)
            {
                ModelState.AddModelError("", ex.Message);
                return View(vm);
            }
        }
    }
}

