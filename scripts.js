let botao = document.querySelector(".botao-gerar");
let endereco = "https://api.groq.com/openai/v1/chat/completions";

async function gerarcodigo() {
  let textousuario = document.querySelector(".caixa-texto").value;
  let blococodigo = document.querySelector(".bloco-codigo");
  let resultadocodigo = document.querySelector(".resultado-codigo");

  let resposta = await fetch(endereco, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "Bearer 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",
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content:
            "Você é um gerador de código HTML e CSS. Responda SOMENTE com código puro. Formato: primeiro <style> com o CSS, depois o HTML. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use rotate.",
        },
        {
          role: "user",
          content: textousuario,
        },
      ],
    }),
  });

  let dados = await resposta.json();
  let resultado = dados.choices[0].message.content;

  blococodigo.textContent = resultado;
  resultadocodigo.srcdoc = resultado;
}

botao.addEventListener("click", gerarcodigo);
