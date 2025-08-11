using Microsoft.AspNetCore.Mvc;
using BLL;
using DAL;
using Entities;

namespace SurTech.Controllers
{
    public class LoginController : Controller
    {

        private readonly LoginBLL _LoginBLL;
        private readonly IConfiguration _Configuration;
        public LoginController(LoginBLL loginBLL, IConfiguration configuration)
        {
            _LoginBLL = loginBLL;
            _Configuration = configuration;
        }

        #region Vistas Login
        public IActionResult InicioSesion()
        {
            return View();
        }

        #endregion

        public IActionResult AreaCliente()
        {

            var usuario = Request.Cookies["Usuario"];


            ViewBag.Cookie = usuario;

            return View();
        }


        #region Metodos Login
        public IActionResult IniciarSesion(string nombreUsuario, string contrasena)
        {
            Reply reply = new Reply();

            try
            {
                Credenciales credencial = new Credenciales
                {
                    Usuario = nombreUsuario,
                    Contrasena = contrasena
                };

                var Conexion = _Configuration.GetConnectionString("ConexionBD");
                var respuesta = _LoginBLL.IniciarSesion(credencial, Conexion);


                Console.WriteLine($" ID Usuario en Controller antes de crear cookie: {respuesta.CredencialUsuario?.IdUsuario}");
                Console.WriteLine($" Usuario: {respuesta.CredencialUsuario?.Usuario}");
                Console.WriteLine($" RolId: {respuesta.CredencialUsuario?.RolId}");

                if (respuesta.Ok)
                {

                    var cookieOptions = new CookieOptions
                    {
                        Expires = DateTime.Now.AddMinutes(30),
                        HttpOnly = false,
                        SameSite = SameSiteMode.None,
                        Secure = true
                    };


                    if (respuesta.CredencialUsuario?.IdUsuario != null)
                    {
                        Response.Cookies.Append("IdUsuario", respuesta.CredencialUsuario.IdUsuario.ToString(), cookieOptions);
                        Response.Cookies.Append("Usuario", respuesta.CredencialUsuario.Usuario, cookieOptions);
                        Response.Cookies.Append("RolId", respuesta.CredencialUsuario.RolId.ToString(), cookieOptions);
                    }

                    else
                    {
                        Console.WriteLine(" Error: El ID del usuario es nulo. No se guardará la cookie.");
                    }

                    reply.Ok = true;
                    reply.Message = "Inicio de sesión exitoso";
                    reply.CredencialUsuario = respuesta.CredencialUsuario;
                }
                else
                {
                    reply.Ok = false;
                    reply.Message = respuesta.Message;
                }
            }
            catch (Exception ex)
            {
                reply.Ok = false;
                reply.Message = $"Error en el controlador: {ex.Message}";
            }

            return Json(reply);
        }




        [HttpPost]
        public IActionResult InsertarUsuarios([FromBody] Usuarios usuario)
        {
            try
            {
                var Conexion = _Configuration.GetConnectionString("ConexionBD");
                var respuesta = _LoginBLL.InsertarUsuarios(usuario, Conexion);

                if (respuesta.Ok)
                {
                    return Json(new
                    {
                        ok = true,
                        message = "Usuario registrado exitosamente"
                    });
                }
                else
                {
                    return Json(new
                    {
                        ok = false,
                        message = respuesta.Message
                    });
                }
            }
            catch (Exception ex)
            {
                return Json(new
                {
                    ok = false,
                    message = $"Error al registrar usuario: {ex.Message}"
                });
            }
        }

        #endregion 
    }
}
