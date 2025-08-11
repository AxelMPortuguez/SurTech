(function () {
    var btn = document.getElementById('togglePwd');
    var inp = document.getElementById('NuevaContrasena');
    if (!btn || !inp) return;

    btn.addEventListener('click', function () {
        var mostrar = inp.type === 'password';
        inp.type = mostrar ? 'text' : 'password';
        btn.textContent = mostrar ? 'Ocultar' : 'Mostrar';
    });
})();
