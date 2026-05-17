const form = document.getElementById("formAgendamento");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function(event){

  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const servico = document.getElementById("servico").value;
  const barbeiro = document.getElementById("barbeiro").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;

  const numeros = {
    "Jhon": "5571993520365",
    "André": "5571993242772",
  };

  const numeroBarbeiro = numeros[barbeiro];

  const mensagem = `
📅 NOVO AGENDAMENTO

👤 Cliente: ${nome}
✂ Serviço: ${servico}
💈 Barbeiro: ${barbeiro}
📆 Data: ${data}
⏰ Hora: ${hora}
  `;

  const mensagemFormatada = encodeURIComponent(mensagem);

  const linkWhatsApp = `https://wa.me/${numeroBarbeiro}?text=${mensagemFormatada}`;

  resultado.innerHTML = `
    Agendamento confirmado! <br><br>
    Cliente: <strong>${nome}</strong><br>
    Serviço: <strong>${servico}</strong><br>
    Barbeiro: <strong>${barbeiro}</strong><br>
    Data: <strong>${data}</strong><br>
    Horário: <strong>${hora}</strong>
  `;

  window.open(linkWhatsApp, "_blank");

  form.reset();

});