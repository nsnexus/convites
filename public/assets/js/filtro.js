// Filtra apenas a exibição. Os totais e a exportação continuam completos.
export function filtro(area, lista, dados, admin = false) {
  area.replaceChildren();
  if (!dados.length) return;
  area.className = 'busca-lista';
  const busca = document.createElement('input');
  busca.type = 'search';
  busca.placeholder = admin ? 'Buscar modelo' : 'Buscar convidado';
  busca.setAttribute('aria-label', busca.placeholder);
  const status = document.createElement('select');
  status.setAttribute('aria-label', 'Filtrar por situação');
  const opcoes = admin ? ['Todos','Públicos ativos','Inativos','Exclusivos'] : ['Todas as respostas','Vão','Não vão'];
  opcoes.forEach(txt => status.add(new Option(txt)));
  const resumo = document.createElement('span');
  resumo.setAttribute('role','status');
  const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const atualizar = () => {
    let total = 0;
    dados.forEach((d,i) => {
      const aceita = admin ? [true, d.ativo && !d.exclusivo, !d.ativo, d.exclusivo] : [true, d.vai, !d.vai];
      const mostrar = aceita[status.selectedIndex] && normal(d.nome).includes(normal(busca.value));
      lista.children[i].hidden = !mostrar;
      if (mostrar) total++;
    });
    resumo.textContent = total + ' de ' + dados.length;
  };
  busca.oninput = status.onchange = atualizar;
  area.append(busca,status,resumo);
  atualizar();
}
