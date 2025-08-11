$(document).ready(function () {
    $(".tabs li").click(function () {
        $(".tabs li").removeClass("active");
        $(this).addClass("active");

        $(".tab-content").removeClass("active");
        const tab = $(this).data("tab");
        $("." + tab).addClass("active");

        $("#modalEditar").removeClass("show");
    });

    $("#formRegistro").submit(function (e) {
        e.preventDefault();

        const contrasena = $("#contrasenaUsuario").val().trim();
        if (!contrasena) {
            Swal.fire("⚠ Atención", "La contraseña es obligatoria.", "warning");
            return;
        }

        const data = {
            NombreUsuario: $("#nombreUsuario").val().trim(),
            CorreoUsuario: $("#correoUsuario").val().trim(),
            ContrasenaUsuario: contrasena,
            IdRol: $("#rolUsuario").val()
        };

        $.post("/Admin/RegistrarUsuario", data)
            .done(() => {
                Swal.fire({
                    icon: "success",
                    title: "Usuario registrado correctamente ✅",
                    showConfirmButton: false,
                    timer: 2000
                }).then(() => location.reload());
            })
            .fail(() => Swal.fire("❌ Error", "No se pudo registrar el usuario.", "error"));
    });

    $(".btn-editar").click(function () {
        const row = $(this).closest("tr");
        $("#editIdUsuario").val(row.data("id"));
        $("#editNombreUsuario").val(row.data("nombre"));
        $("#editCorreoUsuario").val(row.data("correo"));
        $("#editRolUsuario").val(row.data("idrol"));
        $("#editContrasenaUsuario").val(""); 

        $("#modalEditar").addClass("show"); 
    });

    $("#btnCerrarModal").click(function () {
        $("#modalEditar").removeClass("show");
    });

    $(document).on("click", "#modalEditar", function (e) {
        if ($(e.target).is("#modalEditar")) {
            $("#modalEditar").removeClass("show");
        }
    });
});
