
$(function () {

    
    $('.tab-btn').on('click', function () {
        const tab = $(this).data('tab');
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
        $('.tab-panel').removeClass('active');
        $('#' + tab).addClass('active');
    });

    
    function formatMoney(n) {
        return '₡ ' + Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function recalcTotal() {
        let total = 0;
        $('#cartBody tr').each(function () {
            const $tr = $(this);
            const precio = parseFloat($tr.data('precio')) || 0;
            const qty = parseInt($tr.find('.qty').val(), 10) || 1;
            total += precio * qty;
        });
        $('#cartTotal').text(formatMoney(total));
    }

  
    $('#cartBody tr').each(function () {
        const $tr = $(this);
        const precio = parseFloat($tr.data('precio')) || 0;
        const qty = parseInt($tr.find('.qty').val(), 10) || 1;
        const sub = precio * qty;
        $tr.find('.sub').text(formatMoney(sub)).data('subtotal', sub);
    });
    recalcTotal();

    
    let tQty;
    $('#cartBody').on('input', '.qty', function () {
        const $inp = $(this);
        clearTimeout(tQty);

        tQty = setTimeout(function () {
            const tr = $inp.closest('tr');
            const idProducto = tr.data('id');
            let cant = parseInt($inp.val(), 10);

            if (isNaN(cant) || cant < 1) { cant = 1; $inp.val(1); }

            $.post('/Carrito/Actualizar', { idProducto, cantidad: cant })
                .done(res => {
                    if (res && res.ok) {
                        const precio = parseFloat(tr.data('precio')) || 0;
                        const sub = precio * cant;

                        tr.find('.sub')
                            .text(formatMoney(sub))
                            .data('subtotal', sub);

                        recalcTotal();

                        tr.addClass('row-updated');
                        setTimeout(() => tr.removeClass('row-updated'), 600);
                    } else {
                        Swal.fire({ icon: 'warning', title: 'Aviso', text: res?.message || 'No se pudo actualizar la cantidad.' });
                    }
                })
                .fail(xhr => {
                    console.error(xhr.responseText);
                    Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo actualizar la cantidad.' });
                });
        }, 250);
    });


    $('#cartBody').on('click', '.btn-del', function () {
        const tr = $(this).closest('tr');
        const idProducto = tr.data('id');

        Swal.fire({
            title: '¿Eliminar artículo?',
            text: 'Se quitará del carrito.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then(r => {
            if (!r.isConfirmed) return;

            $.post('/Carrito/Eliminar', { idProducto })
                .done(res => {
                    if (res && res.ok) {
                        tr.remove();
                        recalcTotal();
                        Swal.fire({ icon: 'success', title: 'Eliminado', timer: 1200, showConfirmButton: false });
                        if ($('#cartBody tr').length === 0) location.reload();
                    } else {
                        Swal.fire({ icon: 'warning', title: 'Aviso', text: res?.message || 'No se pudo eliminar.' });
                    }
                })
                .fail(xhr => {
                    console.error(xhr.responseText);
                    Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo eliminar el producto.' });
                });
        });
    });

  
    $('#btnConfirmar').on('click', function () {
        Swal.fire({
            title: '¿Confirmar compra?',
            text: 'Se generará el pedido con los productos del carrito.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Sí, confirmar',
            cancelButtonText: 'Cancelar'
        }).then(r => {
            if (!r.isConfirmed) return;

            $.post('/Carrito/Confirmar')
                .done(res => {
                    if (res && res.ok) {
                        Swal.fire({
                            icon: 'success',
                            title: `Pedido #${res.idCompra}`,
                            text: `Total: ${formatMoney(res.total)}`,
                            timer: 2200,
                            showConfirmButton: false
                        }).then(() => location.reload());
                    } else {
                        Swal.fire({ icon: 'warning', title: 'Aviso', text: res?.message || 'No se pudo confirmar la compra.' });
                    }
                })
                .fail(xhr => {
                    console.error(xhr.responseText);
                    Swal.fire({ icon: 'error', title: 'Error', text: 'Error al confirmar la compra.' });
                });
        });
    });


    $(document).on('click', '.btn-ver', function () {
        const id = $(this).data('id');
        $('#detallePedidoBody').html('Cargando...');
        $('#detallePedidoModal').show();
        $('#detallePedidoBody').load('/Carrito/Detalle?idCompra=' + encodeURIComponent(id), function (resp, status, xhr) {
            if (status === 'error') {
                console.error(xhr.responseText);
                $('#detallePedidoBody').html('<div class="empty">Error cargando el detalle.</div>');
            }
        });
    });

    $('#closeDetalle').on('click', function () {
        $('#detallePedidoModal').hide();
        $('#detallePedidoBody').empty();
    });
});
