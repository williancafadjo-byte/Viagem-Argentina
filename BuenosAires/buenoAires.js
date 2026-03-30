function passagemVoo() {
    alert('Ida Buenos Aires: 15 de Abril - 08:05 AM - SLA - AR 1489/EYEB; Chegada em Buenos Aires: 10:10 AM - Jorge Newbery (AEP)');
    alert('Volta SP: 20 de Abril - 09:00 AM - AEP; Chegada em SP: 20 de Abril 11:50 AM - Guarulhos (GRU)');
}
function hospedagemBuenosAires(){
    let confirmacao = confirm ('Airbnb: "Avenida General Las Heras 1860 Buenos Aires, Buenos Aires C1021"');
    if(confirmacao == true){
        window.location.href = 'https://maps.app.goo.gl/ne3D5g1FGh4i759Q7';
    } else{
        return;
    }
}
function voltarPaginaPrincipal() {
    // Opção 1: Voltar para a página anterior (se veio de outra página)
    window.history.back();
}