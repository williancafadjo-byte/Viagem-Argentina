function passagemVoo() {
    alert('Ida Salta: 12 de Abril - 10:50 AM - MDZ - AR 1434/QYEB; Chegada Salta: 12 de Abril - 12:30 - Aeroporto Inter Salta Martín Miguel de Güemes (SLA)');
    alert('Ida Buenos Aires: 15 de Abril - 08:05 AM - SLA - AR 1489/EYEB; Chegada em Buenos Aires: 10:10 - Jorge Newbery (AEP)');
}
function hospedagemSalta(){
    let confirmacao = confirm ('Airbnb: "Buenos Aires 68, Salta, Salta A4400"');
    if(confirmacao == true){
        window.location.href = 'https://maps.app.goo.gl/ufJv7orxCjSEWHfDA';
    } else{
        return;
    }
}
function voltarPaginaPrincipal() {
    // Opção 1: Voltar para a página anterior (se veio de outra página)
    window.history.back();
}