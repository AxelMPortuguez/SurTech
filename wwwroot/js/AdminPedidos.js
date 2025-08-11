(function () {

    $(document).on('click', '.btn-detalle', function () {
        const id = $(this).closest('tr').data('id');
        $('#detallePedidoBody').html('Cargando...');
        $('#detallePedidoModal').show();
        $('#detallePedidoBody').load('/Admin/DetallePedido?idCompra=' + encodeURIComponent(id), function (resp, status, xhr) {
            if (status === 'error') {
                console.error(xhr?.responseText);
                $('#detallePedidoBody').html('<div class="empty">Error cargando el detalle.</div>');
            }
        });
    });
    $('#closeDetalle').on('click', function () {
        $('#detallePedidoModal').hide();
        $('#detallePedidoBody').empty();
    });


    $(document).on('click', '.btn-guardar', function () {
        const $tr = $(this).closest('tr');
        const idCompra = $tr.data('id');
        const nuevoEstado = $tr.find('.estado-select').val();

        Swal.fire({
            title: '¿Cambiar estado?',
            text: `El pedido #${idCompra} pasará a "${nuevoEstado}".`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, cambiar',
            cancelButtonText: 'Cancelar'
        }).then(res => {
            if (!res.isConfirmed) return;

            $.post('/Admin/CambiarEstado', { idCompra, nuevoEstado })
                .done(resp => {
                    if (resp && resp.ok) {
                     
                        const $badge = $tr.find('.estado-badge');
                        $badge.text(nuevoEstado)
                            .removeClass(function (i, c) { return (c.match(/(^|\s)st-\S+/g) || []).join(' '); })
                            .addClass('st-' + nuevoEstado.toLowerCase());

                        Swal.fire({
                            icon: 'success',
                            title: 'Estado actualizado',
                            timer: 1400,
                            showConfirmButton: false
                        });
                    } else {
                        Swal.fire({ icon: 'warning', title: 'Aviso', text: resp?.message || 'No se pudo actualizar el estado.' });
                    }
                })
                .fail(xhr => {
                    console.error(xhr.responseText);
                    Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo actualizar el estado.' });
                });
        });
    });
})();


