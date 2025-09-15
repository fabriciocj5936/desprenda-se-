
document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('toggle-theme');
  if (btn) {
    btn.onclick = function () {
      document.body.classList.toggle('modo-escuro');
      this.textContent = document.body.classList.contains('modo-escuro') ? '◐' : '◑';//transforma do modo claro para o escuro
    };
  }
});

document.querySelector('.header-search form').addEventListener('submit', function (e)//bota o evento de submit ao formulário
{
  e.preventDefault();
  const valor = this.q.value.trim().toLowerCase();
  const secoes = ['casa', 'contatos', 'sobre', 'depoimentos', 'concientizacao'];
  if (secoes.includes(valor)) {//if faz isso
    window.location.hash = '#' + valor;//ve se o valor está na lista '#' é ancora e valor é variavel
  } else {//else senao faz isso
    alert('Página não existente');//o que aoarece
  }
  //detalhe , isso n é usado
});


function mostrarInfo(opcoes) {
  const resultado = document.getElementById('resultado');

  if (opcoes === 'ansiedade e depressão') {
    resultado.innerHTML = `
      <h3>Ansiedade e Depressão</h3>
      <p>Essas condições podem afetar o humor e o bem-estar geral.</p>
      <p>É importante buscar ajuda profissional se você ou alguém que você conhece estiver enfrentando esses problemas.</p>
      <p>O tratamento pode incluir terapia, medicação e apoio social.</p>
      <img src="https://placekitten.com/200/150">
    `;
  } else if (opcoes === 'psicose e alucinações') {
    resultado.innerHTML = `
      <h3>Psicose e Alucinações</h3>
      <p>Esses transtornos afetam a percepção da realidade.</p>
    `;
  } else if (opcoes === 'transtorno de humor e agressividade') {
    resultado.innerHTML = `
      <h3>Transtorno de Humor e Agressividade</h3>
      <p>Esses sintomas podem dificultar a convivência social.</p>
    `;
  } else if (opcoes === 'comprometimento da memoria e atenção') {
    resultado.innerHTML = `
      <h3>Comprometimento da Memória e Atenção</h3>
      <p>Afeta o desempenho em tarefas do dia a dia.</p>
    `;
  } else if (opcoes === 'isolamento social') {
    resultado.innerHTML = `
      <h3>Isolamento Social</h3>
      <p>Pode ser sintoma e também consequência de outros transtornos.</p>
    `;
  }
}

const title = document.getElementById('main-title');
const intro = document.getElementById('main-intro');
const langSelector = document.getElementById('lang-selector');

function setLanguage(lang) {
  if (translations[lang]) {
    title.textContent = translations[lang].title;
    intro.textContent = translations[lang].intro;
  }
}

langSelector.addEventListener('change', (event) => {
  setLanguage(event.target.value);
});


setLanguage('pt');

async function traduzirTexto(texto, idiomaAlvo) {
  const chaveAPI = 'a chave quando for feita'; 
  const urlAPI = 'https://translation.googleapis.com/language/translate/v2';

  try {
    const resposta = await fetch(`${urlAPI}?key=${chaveAPI}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: texto,
        target: idiomaAlvo,
      }),
    });

    if (!resposta.ok) {
      throw new Error(`Erro na tradução: ${resposta.statusText}`);
    }

    const dados = await resposta.json();
    return dados.data.translations[0].translatedText;

  } catch (erro) {
    console.error('Erro ao traduzir:', erro);
    return texto;
  }
}

// Exemplo de uso
const textoOriginal = "Olá, mundo!";
const idiomaDestino = "en"; // Traduzir para inglês

traduzirTexto(textoOriginal, idiomaDestino)
  .then(textoTraduzido => {
    console.log(`Original: ${textoOriginal}`);
    console.log(`Traduzido: ${textoTraduzido}`);
  });