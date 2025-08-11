$(function () {
    const $modal = $("#modalEditarProducto");

    function openEditModal() {
        $modal.addClass("show");            
    }
    function closeEditModal() {
        $modal.removeClass("show");          
    }


    $modal.on("click", function (e) {
        if (e.target.id === "modalEditarProducto") closeEditModal();
    });
    $(document).on("keydown", function (e) {
        if (e.key === "Escape") closeEditModal();
    });

    $(".tabs .tab").on("click", function () {
        $(".tabs .tab").removeClass("active");
        $(this).addClass("active");
        $(".tab-content").removeClass("active");
        $("." + $(this).data("tab")).addClass("active");
        closeEditModal();
    });

    $("#ImagenFile").on("change", function () {
        const f = this.files && this.files[0];
        if (!f) return $("#previewRegistro").hide();
        const url = URL.createObjectURL(f);
        $("#previewRegistro").attr("src", url).show();
    });

    $("#formRegistroProducto").on("submit", function (e) {
        e.preventDefault();
        const fd = new FormData(this);

        $.ajax({
            url: "/Admin/RegistrarProducto",
            method: "POST",
            data: fd,
            processData: false,
            contentType: false
        }).done(resp => {
            if (resp?.success) {
                Swal.fire({
                    icon: "success",
                    title: resp.message || "Producto registrado",
                    timer: 1600,
                    showConfirmButton: false,
                    zIndex: 20000
                }).then(() => location.reload());
            } else {
                Swal.fire("Error", resp?.message || "No se pudo registrar.", "error");
            }
        }).fail(() => Swal.fire("Error", "Fallo de red al registrar.", "error"));
    });

    $(".btn-editar").on("click", function () {
        const row = $(this).closest("tr");
        $("#editIdProducto").val(row.data("id"));
        $("#editNombre").val(row.data("nombre"));
        $("#editDescripcion").val(row.data("descripcion"));
        $("#editPrecio").val(row.data("precio"));
        $("#editStock").val(row.data("stock"));
        $("#editIdCategoria").val(row.data("idcat"));

        const img = row.data("img") || "";
        $("#editImagenActual").val(img);
        if (img) { $("#previewEditar").attr("src", img).show(); }
        else { $("#previewEditar").hide(); }

        $("#editImagenFile").val("");
        openEditModal();
    });

    $("#editImagenFile").on("change", function () {
        const f = this.files && this.files[0];
        if (!f) return;
        const url = URL.createObjectURL(f);
        $("#previewEditar").attr("src", url).show();
    });

    $("#formEditarProducto").on("submit", function (e) {
        e.preventDefault();
        const fd = new FormData(this);

        $.ajax({
            url: "/Admin/EditarProducto",
            method: "POST",
            data: fd,
            processData: false,
            contentType: false
        }).done(resp => {
            if (resp?.success) {
                closeEditModal();
                setTimeout(() => {
                    Swal.fire({
                        icon: "success",
                        title: resp.message || "Producto editado",
                        timer: 1600,
                        showConfirmButton: false,
                        zIndex: 20000
                    }).then(() => location.reload());
                }, 50);
            } else {
                Swal.fire("Error", resp?.message || "No se pudo editar.", "error");
            }
        }).fail(() => Swal.fire("Error", "Fallo de red al editar.", "error"));
    });

 
    $(".btn-eliminar").on("click", function () {
        const id = $(this).data("id");
        Swal.fire({
            title: "¿Eliminar producto?",
            text: "Esta acción no se puede deshacer.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
            zIndex: 20000
        }).then(res => {
            if (!res.isConfirmed) return;

            $.post("/Admin/EliminarProducto", { id })
                .done(resp => {
                    if (resp?.success) {
                        Swal.fire({
                            icon: "success",
                            title: resp.message || "Producto eliminado",
                            timer: 1400,
                            showConfirmButton: false,
                            zIndex: 20000
                        }).then(() => location.reload());
                    } else {
                        Swal.fire("Error", resp?.message || "No se pudo eliminar.", "error");
                    }
                })
                .fail(() => Swal.fire("Error", "Fallo de red al eliminar.", "error"));
        });
    });

    $("#btnCerrarModalProd").on("click", closeEditModal);
});
