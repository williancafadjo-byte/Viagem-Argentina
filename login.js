const usuarioSite = 'Gessk'
const senhaUsuario = 'Argentina2026';

document.getElementById('loginForm').addEventListener('submit', function(e){
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (senha === senhaUsuario && usuario === usuarioSite) {
        window.location.href = 'principal.html';
    } else {
        alert ('Senha ou usuario incorretos, tente novamente!');
    }
});