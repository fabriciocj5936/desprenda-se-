document.getElementById('toggle-theme').onclick = function() {
  document.body.classList.toggle('modo-escuro');
  this.textContent = document.body.classList.contains('modo-escuro') ? '☀️' : '🌙';
};

async function traduzirTexto(texto, idiomaAlvo) {
  const chaveAPI = 'SUA_CHAVE_DE_API_AQUI'; 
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
