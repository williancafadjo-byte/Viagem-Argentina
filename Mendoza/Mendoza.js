function passagemVoo() {
    alert('Ida Mendoza: 07 de Abril - 08:10 AM - GRU - LA8019; Chegada Mendoza: 07 de Abril - 12:10 - El Plumerillo (MDZ)');
    alert('Ida Salta: 12 de Abril - 10:50 AM - MDZ - AR 1434/QYEB; Chegada Salta: 12 de Abril - 12:30 - Aeroporto Inter Salta Martín Miguel de Güemes (SLA)');
}
function hospedagemMendoza(){
    let confirmacao = confirm ('Casa da Dana: Julio Leónidas Aguirre 62, M5500AWM Mendoza, Argentina');
    if(confirmacao == true){
        window.location.href = 'https://maps.app.goo.gl/f2o3AsbHUXqrgZmt8';
    } else{
        return;
    }
    alert('Casa da Dana: Julio Leónidas Aguirre 62, M5500AWM Mendoza, Argentina')
    window.location.href = 'https://maps.app.goo.gl/f2o3AsbHUXqrgZmt8';
}
function voltarPaginaPrincipal() {
    // Opção 1: Voltar para a página anterior (se veio de outra página)
    window.history.back();
}