jsLogin = {
    objetos: {},
    controles: {
        inputUsuario: '#inputUsuario',
        inputContrasena: '#inputContrasena'
    },
    botones: {
        btnLogin: '#btnLogin'
    },
    variables: {
        Usuario: null,
        Contrasena: null
    },
    metodos: {
        InicioSesion: function (event) {
            event.preventDefault();

            jsLogin.variables.Usuario = $(jsLogin.controles.inputUsuario).val().trim();
            jsLogin.variables.Contrasena = $(jsLogin.controles.inputContrasena).val().trim();

            $.ajax({
                url: '/Login/IniciarSesion',
                type: 'POST',
                data: { nombreUsuario: jsLogin.variables.Usuario, contrasena: jsLogin.variables.Contrasena },
                success: function (result) {
                    console.log('Respuesta del servidor:', result);
                    if (result.ok) {
                        swal.fire({
                            title: "Éxito",
                            text: result.message,
                            icon: "success",
                            confirmButtonText: "Continuar!",
                            confirmButtonColor: "rgb(60, 179, 113)"
                        });

                        document.cookie = "RolId=" + result.credencialUsuario.rolId;
                        document.cookie = "Usuario=" + result.credencialUsuario.usuario;

                        setTimeout(function () {

                            if (result.credencialUsuario.rolId === 1) {
                                window.location.href = '/Cliente/Index'; r
                            } else if (result.credencialUsuario.rolId === 2) {
                                window.location.href = '/Cliente/Index';
                            }
                        }, 2000);
                    } else {
                        swal.fire({
                            title: "Error",
                            text: result.message,
                            icon: "error",
                            confirmButtonText: "Continuar!",
                            confirmButtonColor: "rgb(60, 179, 113)"
                        });
                    }
                },
                error: function (xhr, status, error) {
                    console.log('Error en la petición AJAX: ', error);
                    console.log('Respuesta completa: ', xhr.responseText);

                    swal.fire({
                        title: "Advertencia",
                        text: "No se encontró el método",
                        icon: "warning",
                        confirmButtonText: "Continuar!",
                        confirmButtonColor: "rgb(60, 179, 113)"
                    });
                }
            });
        },


        GuardarUsuarios: function (event) {
            event.preventDefault();

            if (
                $('#nombre').val().trim() === "" ||
                $('#correo').val().trim() === "" ||
                $('#contrasena').val().trim() === ""
            ) {
                Swal.fire({
                    title: "Error",
                    text: "Rellene todos los campos obligatorios",
                    icon: "warning",
                    confirmButtonText: "Continuar",
                    confirmButtonColor: "#3CB371"
                });
                return;
            }

            var usuario = {
                NombreUsuario: $('#nombre').val().trim(),
                CorreoUsuario: $('#correo').val().trim(),
                ContrasenaUsuario: $('#contrasena').val().trim(),
                IdRol: 2
            };

            $.ajax({
                url: '/Login/InsertarUsuarios',
                type: 'POST',
                contentType: 'application/json',
                data: JSON.stringify(usuario),
                success: function (result) {
                    if (result.ok) {
                        Swal.fire({
                            title: "Éxito",
                            text: result.message,
                            icon: "success",
                            confirmButtonText: "Continuar",
                            confirmButtonColor: "#3CB371"
                        });
                        $('#miModal').modal('hide');
                        setTimeout(function () {
                            window.location.reload();
                        }, 2000);
                    } else {
                        Swal.fire({
                            title: "Error",
                            text: result.message,
                            icon: "error",
                            confirmButtonText: "Continuar",
                            confirmButtonColor: "#3CB371"
                        });
                    }
                },
                error: function () {
                    Swal.fire({
                        title: "Advertencia",
                        text: "No se encontró el método en el servidor",
                        icon: "warning",
                        confirmButtonText: "Continuar",
                        confirmButtonColor: "#3CB371"
                    });
                }
            });
        }
    },

    eventos: function () {
        $(jsLogin.botones.btnLogin).on("click", function (event) {
            jsLogin.metodos.InicioSesion(event);
        });

        $('#BtRegistrar').on('click', function (event) {
            jsLogin.metodos.GuardarUsuarios(event);
        });
    }
};

$(function () {
    jsLogin.eventos();
});






























let usuarioCookie = document.cookie
    .split('; ')
    .find(row => row.startsWith('IdUsuario='));

if (usuarioCookie) {
    usuarioCookie = usuarioCookie.split('=')[1];
    console.log("📌 ID Usuario desde cookie:", usuarioCookie);
} else {
    console.warn("⚠️ No se encontró la cookie 'Usuario'.");
}
