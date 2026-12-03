const preferenciaDoSistema = window.matchMedia('(prefers-reduced-motion: reduce)');
const controleDeAnimacoes = document.getElementById('reduzir-animacoes');
const chaveDeAnimacoes = 'direcao-delas-reduzir-animacoes';
let preferenciaSalva = null;

try {
  const valorSalvo = localStorage.getItem(chaveDeAnimacoes);
  if (valorSalvo === 'true' || valorSalvo === 'false') {
    preferenciaSalva = valorSalvo === 'true';
  }
} catch {
  // O controle continua funcionando quando o navegador bloqueia o armazenamento.
}

function aplicarPreferenciaDeAnimacoes() {
  const reduzir = preferenciaSalva ?? preferenciaDoSistema.matches;
  controleDeAnimacoes.checked = reduzir;
  document.documentElement.dataset.motion = reduzir ? 'reduced' : 'full';
}

aplicarPreferenciaDeAnimacoes();
controleDeAnimacoes.closest('label').hidden = false;

controleDeAnimacoes.addEventListener('change', function () {
  preferenciaSalva = controleDeAnimacoes.checked;
  aplicarPreferenciaDeAnimacoes();
  try {
    localStorage.setItem(chaveDeAnimacoes, String(preferenciaSalva));
  } catch {
    // Sem armazenamento, a escolha vale enquanto esta página estiver aberta.
  }
});

preferenciaDoSistema.addEventListener('change', aplicarPreferenciaDeAnimacoes);

function voltarAoTopo() {
  const reduzirMovimento = document.documentElement.dataset.motion === 'reduced';

  window.scrollTo({
    top: 0,
    behavior: reduzirMovimento ? 'instant' : 'smooth'
  });
}

document.getElementById('voltar-ao-topo').addEventListener('click', voltarAoTopo);
