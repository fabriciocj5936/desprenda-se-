
document.getElementById('diagnostico-form').onsubmit = function(e) {
  e.preventDefault();
  let soma = 0;
  for(let i=1; i<=3; i++) {
    const resposta = document.querySelector('input[name="q'+i+'"]:checked');
    if(resposta) soma += parseInt(resposta.value);
  }
  let diagnostico = '';
  if(soma <= 1) {
    diagnostico = 'Você está bem!';
  } else if(soma <= 3) {
    diagnostico = 'Atenção: sinais leves, cuide-se!';
  } else {
    diagnostico = 'Procure orientação, sinais de cansaço intenso.';
  }
  document.getElementById('resultado').textContent = diagnostico;
};

document.getElementById('toggle-theme').onclick = function() {
  document.body.classList.toggle('modo-escuro');
  this.textContent = document.body.classList.contains('modo-escuro') ? '☀️ Modo claro' : '🌙 Modo escuro';
};