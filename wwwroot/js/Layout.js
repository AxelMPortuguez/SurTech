$(document).ready(function () {
    const toggleButton = $('.menu-toggle');
    const icon = toggleButton.find('i');

    toggleButton.click(function () {
        $('body').toggleClass('sidebar-hidden');
        const isClosed = $('body').hasClass('sidebar-hidden');
        localStorage.setItem('sidebar', isClosed ? 'closed' : 'open');
        icon.removeClass('fa-bars fa-times').addClass(isClosed ? 'fa-bars' : 'fa-times');
    });

    if (localStorage.getItem('sidebar') === 'closed') {
        $('body').addClass('sidebar-hidden');
        icon.removeClass('fa-times').addClass('fa-bars');
    } else {
        $('body').removeClass('sidebar-hidden');
        icon.removeClass('fa-bars').addClass('fa-times');
    }

    $('#btnToggleDarkMode').click(function (e) {
        e.preventDefault();
        $('body').toggleClass('dark-mode');

        const isDark = $('body').hasClass('dark-mode');
        localStorage.setItem('modoOscuro', isDark ? 'on' : 'off');
        $(this).html(`<i class="fa ${isDark ? 'fa-sun' : 'fa-moon'}"></i> ${isDark ? 'Modo Claro' : 'Modo Oscuro'}`);
    });

    if (localStorage.getItem('modoOscuro') === 'on') {
        $('body').addClass('dark-mode');
        $('#btnToggleDarkMode').html('<i class="fa fa-sun"></i> Modo Claro');
    }

    $(document).on('click', '.submenu-toggle', function () {
        const $li = $(this).closest('.has-submenu');
        $li.toggleClass('open');
        $li.find('.submenu').first().stop(true, true).slideToggle(150);
    });

    $(document).on('click', '.cart-btn', function (e) {
        e.preventDefault();
        window.location.href = '/Carrito/Index';
    });
});
