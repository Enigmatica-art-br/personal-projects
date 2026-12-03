function voltarAoTopo() {
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: 0,
    behavior: reduzirMovimento ? 'instant' : 'smooth'
  });
}

document.getElementById('voltar-ao-topo').addEventListener('click', voltarAoTopo);
