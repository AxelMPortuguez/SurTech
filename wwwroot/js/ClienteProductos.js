$(document).ready(function () {
    $(document).on('click', '.btn-add', function (e) {
        e.preventDefault();

        const idProducto = $(this).data('id');
        const cantidad = 1;

        $.ajax({
            url: '/Carrito/Agregar',
            type: 'POST',
            data: { idProducto, cantidad },
            success: function (resp) {
                if (resp && resp.ok) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Producto agregado',
                        text: 'Se añadió al carrito.',
                        timer: 1400,
                        showConfirmButton: false
                    });
                } else {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Aviso',
                        text: (resp && resp.message) || 'No se pudo agregar el producto.'
                    });
                }
            },
            error: function (xhr) {
                console.error(xhr.responseText);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Error al agregar el producto.'
                });
            }
        });
    });
});

