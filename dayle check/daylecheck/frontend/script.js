const API = "http://localhost:3000/daylecheck";

async function carregarTarefas() {
  const cards = document.getElementById("cards");

  if (!cards) return;

  const resposta = await fetch(`${API}/listar`);
  const tarefas = await resposta.json();

  cards.innerHTML = "";

  tarefas.forEach((tarefa) => {
    cards.innerHTML += `
      <div class="card">
        <img src="${tarefa.imagem}" alt="">
        <h3>${tarefa.nome}</h3>
        <p>${tarefa.descricao}</p>
      </div>
    `;
  });
}

window.onload = carregarTarefas;


const form = document.getElementById("formTarefa");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const tarefa = {
        nome: document.getElementById("nome").value,
        descricao: document.getElementById("descricao").value,
        dataInicio: new Date(document.getElementById("dataInicio").value),
        dataFim: new Date(document.getElementById("dataFim").value),
        imagem: document.getElementById("imagem").value        
    };
    
    const resposta = await fetch(`${API}/cadastrar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(tarefa)
    });

    if (resposta.ok) {
      document.getElementById("mensagem").innerText = "Tarefa salva!";
      form.reset();
    } else {
      document.getElementById("mensagem").innerText = "Erro ao salvar";
    }
  });
}

window.buscarTemperatura = async function () {
  const cidade = document.getElementById("cidade").value;

  const geo = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}`
  );

  const geoDados = await geo.json();

  if (!geoDados.results || geoDados.results.length === 0) {
    document.getElementById("resultado").innerText = "Cidade não encontrada";
    return;
  }

  const lat = geoDados.results[0].latitude;
  const lon = geoDados.results[0].longitude;

  const clima = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`
  );

  const climaDados = await clima.json();

  document.getElementById("resultado").innerText =
    `Temperatura: ${climaDados.current.temperature_2m}°C`;
};