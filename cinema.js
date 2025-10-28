// cinema.js

let filmes = [];
let salas = [];
let sessoes = [];
let ingressosVendidos = 0;

// Atualiza resumo do painel
function atualizarResumo() {
  document.getElementById('resumo-filmes').textContent = `🎬 Filmes: ${filmes.length}`;
  document.getElementById('resumo-salas').textContent = `🏢 Salas: ${salas.length}`;
  document.getElementById('resumo-sessoes').textContent = `🎭 Sessões: ${sessoes.length}`;
  document.getElementById('resumo-ingressos').textContent = `🎫 Ingressos: ${ingressosVendidos}`;
}

// Mostra a tela selecionada
function mostrarTela(tela) {
  const telas = [
    'tela-inicial',
    'tela-cadastrar-filme',
    'tela-cadastrar-sala',
    'tela-cadastrar-sessao',
    'tela-vender-ingresso',
    'tela-ver-sessoes'
  ];
  telas.forEach(id => document.getElementById(id).style.display = (id === tela) ? 'block' : 'none');

  const titulo = document.getElementById('titulo-conteudo');
  switch(tela) {
    case 'tela-cadastrar-filme': titulo.textContent = 'Cadastrar Filme'; break;
    case 'tela-cadastrar-sala': titulo.textContent = 'Cadastrar Sala'; break;
    case 'tela-cadastrar-sessao': titulo.textContent = 'Cadastrar Sessão'; break;
    case 'tela-vender-ingresso': titulo.textContent = 'Vender Ingressos'; break;
    case 'tela-ver-sessoes': titulo.textContent = 'Sessões Disponíveis'; break;
    default: titulo.textContent = 'Bem-vindo ao Sistema de Cinema'; break;
  }

  atualizarListas();
}

// Atualiza todas as listas e selects
function atualizarListas() {
  atualizarListaFilmes();
  atualizarListaSalas();
  atualizarListaSessoes();
  atualizarListaSessoesDisponiveis();
  atualizarSelectFilmes();
  atualizarSelectSalas();
  atualizarSelectSessoes();
}

// Tabelas de Filmes
function atualizarListaFilmes() {
  const tbody = document.querySelector('#lista-filmes tbody');
  tbody.innerHTML = filmes.map(f => `
    <tr>
      <td>${f.titulo}</td>
      <td>${f.duracao} min</td>
      <td>${f.classificacao}</td>
      <td>${f.genero}</td>
    </tr>
  `).join('');
}

// Tabelas de Salas
function atualizarListaSalas() {
  const tbody = document.querySelector('#lista-salas tbody');
  tbody.innerHTML = salas.map(s => `
    <tr>
      <td>${s.numero}</td>
      <td>${s.capacidade}</td>
      <td>${s.tipo}</td>
    </tr>
  `).join('');
}

// Tabelas de Sessões
function atualizarListaSessoes() {
  const tbody = document.querySelector('#lista-sessoes tbody');
  tbody.innerHTML = sessoes.map(s => {
    const filme = filmes.find(f => f.id === s.filmeId);
    const sala = salas.find(sa => sa.id === s.salaId);
    return `
      <tr>
        <td>${filme.titulo}</td>
        <td>${sala.numero}</td>
        <td>${s.data}</td>
        <td>${s.hora}</td>
        <td>R$ ${s.preco.toFixed(2)}</td>
        <td>${s.ingressosVendidos}/${sala.capacidade}</td>
      </tr>
    `;
  }).join('');
}

// Tabelas de Sessões Disponíveis
function atualizarListaSessoesDisponiveis() {
  const tbody = document.getElementById('lista-sessoes-disponiveis');
  tbody.innerHTML = sessoes.map(s => {
    const filme = filmes.find(f => f.id === s.filmeId);
    const sala = salas.find(sa => sa.id === s.salaId);
    return `
      <tr>
        <td>${filme.titulo}</td>
        <td>${sala.numero}</td>
        <td>${s.data}</td>
        <td>${s.hora}</td>
        <td>${s.ingressosVendidos}/${sala.capacidade}</td>
      </tr>
    `;
  }).join('');
}

// Atualiza selects
function atualizarSelectFilmes() {
  const select = document.getElementById('filme-sessao');
  select.innerHTML = `<option value="">Selecione um filme</option>` +
    filmes.map(f => `<option value="${f.id}">${f.titulo}</option>`).join('');
}

function atualizarSelectSalas() {
  const select = document.getElementById('sala-sessao');
  select.innerHTML = `<option value="">Selecione uma sala</option>` +
    salas.map(s => `<option value="${s.id}">Sala ${s.numero} (${s.capacidade} lugares)</option>`).join('');
}

function atualizarSelectSessoes() {
  const select = document.getElementById('sessao-ingresso');
  select.innerHTML = `<option value="">Selecione uma sessão</option>` +
    sessoes.map(s => {
      const filme = filmes.find(f => f.id === s.filmeId);
      const sala = salas.find(sa => sa.id === s.salaId);
      return `<option value="${s.id}">${filme.titulo} - ${s.data} ${s.hora} - Sala ${sala.numero}</option>`;
    }).join('');
}

// Eventos do menu
document.querySelectorAll('.btn-menu').forEach(btn => {
  btn.addEventListener('click', () => {
    mostrarTela('tela-' + btn.dataset.action);
  });
});

// Eventos de formulário
document.getElementById('form-filme').addEventListener('submit', e => {
  e.preventDefault();
  const titulo = document.getElementById('titulo-filme').value;
  const duracao = Number(document.getElementById('duracao-filme').value);
  const classificacao = document.getElementById('classificacao-filme').value;
  const genero = document.getElementById('genero-filme').value;
  filmes.push({ id: Date.now(), titulo, duracao, classificacao, genero });
  e.target.reset();
  atualizarResumo();
  atualizarListaFilmes();
});

document.getElementById('form-sala').addEventListener('submit', e => {
  e.preventDefault();
  const numero = Number(document.getElementById('numero-sala').value);
  const capacidade = Number(document.getElementById('capacidade-sala').value);
  const tipo = document.getElementById('tipo-tela').value;
  salas.push({ id: Date.now(), numero, capacidade, tipo });
  e.target.reset();
  atualizarResumo();
  atualizarListaSalas();
});

document.getElementById('form-sessao').addEventListener('submit', e => {
  e.preventDefault();
  const filmeId = Number(document.getElementById('filme-sessao').value);
  const salaId = Number(document.getElementById('sala-sessao').value);
  const data = document.getElementById('data-sessao').value;
  const hora = document.getElementById('hora-sessao').value;
  const preco = parseFloat(document.getElementById('preco-sessao').value);
  sessoes.push({ id: Date.now(), filmeId, salaId, data, hora, preco, ingressosVendidos: 0 });
  e.target.reset();
  atualizarResumo();
  atualizarListaSessoes();
});

document.getElementById('form-ingresso').addEventListener('submit', e => {
  e.preventDefault();
  const sessaoId = Number(document.getElementById('sessao-ingresso').value);
  const quantidade = Number(document.getElementById('quantidade-ingressos').value);
  const sessao = sessoes.find(s => s.id === sessaoId);
  const sala = salas.find(sa => sa.id === sessao.salaId);

  if(sessao.ingressosVendidos + quantidade > sala.capacidade){
    alert(`Não é possível vender ${quantidade} ingressos. Só restam ${sala.capacidade - sessao.ingressosVendidos} lugares.`);
    return;
  }

  sessao.ingressosVendidos += quantidade;
  ingressosVendidos += quantidade;

  document.getElementById('info-ingresso').innerHTML = `
    <p>Venda realizada: ${quantidade} ingresso(s) vendidos para "${filmes.find(f => f.id === sessao.filmeId).titulo}" na Sala ${sala.numero}.</p>
    <p>Total vendidos nesta sessão: ${sessao.ingressosVendidos}/${sala.capacidade}</p>
  `;

  atualizarResumo();
  atualizarListaSessoes();
  atualizarListaSessoesDisponiveis();
});

// Inicializa
mostrarTela('tela-inicial');
