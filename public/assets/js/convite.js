import { Compositor, carregarModelos, fotoExemplo } from './compositor.js?v=528ded9f';
import { renderizarConvite, tituloDe } from './convite-render.js?v=11001e5b';
import { renderizarCasamento, iniciaisCasal, nomesCasal } from './casamento-render.js?v=28359cb7';
import { ehCasamento, aplicarEstilo } from './estilos.js?v=3a93bdc8';
import { CONFIG, reais } from './config.js?v=12104be8';

const $ = id => document.getElementById(id);
const embed = new URLSearchParams(location.search).has('embed');
const slug = location.pathname.split('/').filter(Boolean).pop();
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Convite de exemplo (/c/exemplo), sem banco
const dataExemplo = dias => {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0,10);
};
const EXEMPLO = {
  slug: 'exemplo', modelo: 'c9803844', homenageado: 'Laura', idade: '15', titulo: 'Os 15 anos da Laura',
  data: dataExemplo(45), hora: '20:00', local: 'Espaço Jardim das Flores', endereco: 'Rua das Acácias, 120, Centro',
  recado: 'Venha celebrar comigo uma noite que eu sonhei a vida inteira.', foto_url: null, ajuste: { zoom: 1, x: .5, y: .5 },
  personalizacao: { estilo: 'princesa', blocos: {
    programacao: { ativo: true, itens: [{ hora: '20:00', texto: 'Recepção' }, { hora: '21:30', texto: 'Valsa' }, { hora: '22:00', texto: 'Jantar e pista' }] },
    traje: { ativo: true, texto: 'Esporte fino. Evite branco.', cores: ['#e0628f', '#f4c2d7', '#c9b8f2'] },
    presentes: { ativo: true, itens: ['Perfume', 'Bolsa', 'Vale-presente'], pix: 'laura15@exemplo.com', tamanhos: 'Roupa M, calçado 36' },
    rsvp: { ativo: true, criancas: true, limite: 4, prazo: dataExemplo(38) } } },
};

let comp, modeloAtual, fotoAtual;
const vd = $('vd'), palco = $('abertura');
let mostrandoAbertura = true, saida;
// a capa do convite só anima depois que o vídeo saiu da frente
let revelarOk, revelar;
const novaRevelacao = () => { revelar = new Promise(ok => { revelarOk = ok; }); };
novaRevelacao();

function mostrarAbertura() {
  clearTimeout(saida);
  mostrandoAbertura = true;
  document.body.classList.add('abertura');
  palco.classList.remove('saindo');
  palco.hidden = false;
  $('convite').hidden = true;
  scrollTo({ top: 0, behavior: 'instant' });
}
// vídeo → convite: o convite já fica pronto por baixo e o vídeo sai com zoom, desfoque e um clarão
function mostrarConvite({ transicao = true } = {}) {
  if (!mostrandoAbertura) return;
  mostrandoAbertura = false;
  $('pular').classList.remove('ver');
  $('convite').hidden = false;
  document.body.classList.remove('abertura');
  scrollTo({ top: 0, behavior: 'instant' });
  if (transicao && !reduz) {
    palco.classList.add('saindo');
    setTimeout(() => revelarOk(), 420);
    saida = setTimeout(() => { palco.hidden = true; palco.classList.remove('saindo'); vd.pause(); }, 1200);
  } else { palco.hidden = true; vd.pause(); revelarOk(); }
}
vd.loop = false;
vd.addEventListener('ended', () => mostrarConvite());

// tela de abrir com o nome, nas cores e fontes do convite
function telaAbrir(c, modelo) {
  const selo = modelo?.tipo === 'selo';
  $('abrir').classList.toggle('selo', selo);
  $('abrirTexto').textContent = selo ? 'Toque no selo para abrir' : 'Toque para abrir';
  $('abrirNome').textContent = selo ? '' : tituloDe(c);
  aplicarEstilo($('abrir'), c.personalizacao || {}, { marcar: false });
}

// iniciais: para vídeos de selo (casamento), vai no selo no lugar da foto
async function montarVideo(modelo, foto, ajuste, iniciais) {
  if (!comp) { comp = new Compositor($('cv'), vd, modelo); vd.src = modelo.video; vd.addEventListener('loadeddata', () => comp.desenhar()); }
  else if (modeloAtual?.id !== modelo.id) comp.trocarModelo(modelo);
  modeloAtual = modelo;
  $('fundo').style.backgroundImage = `url(${modelo.poster})`;
  if (modelo.tipo === 'selo') { const chave = 'selo:' + iniciais; if (chave !== fotoAtual) { fotoAtual = chave; await comp.definirIniciais(iniciais); } return; }
  if (foto !== fotoAtual) { fotoAtual = foto; if (foto) await comp.definirFoto(foto); else comp.definirFoto(fotoExemplo()); }
  if (ajuste) comp.definirAjuste(ajuste);
}
const renderizar = (modelo, ...args) => (ehCasamento(modelo) ? renderizarCasamento : renderizarConvite)(...args);
// fundo da página e barra do navegador na cor do convite
function corDaPagina(main) {
  const cor = main?.style.getPropertyValue('--fundo');
  if (!cor) return;
  document.body.style.backgroundColor = cor;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', cor);
}

// "Pular abertura" aparece alguns segundos depois do vídeo começar
let tPular;
function tocarVideo({ som = false } = {}) {
  vd.muted = !som;
  vd.play().catch(() => { vd.muted = true; vd.play().catch(() => {}); });
  clearTimeout(tPular); $('pular').hidden = false; $('pular').classList.remove('ver');
  tPular = setTimeout(() => { if (mostrandoAbertura && !vd.paused) $('pular').classList.add('ver'); }, 2200);
}
$('pular').onclick = () => mostrarConvite();

if (embed) {
  // Prévia dentro do editor: o /criar chama window.atualizarPrevia(dados) e window.irPara(onde)
  document.body.classList.add('embed');
  $('estado').remove(); $('app').hidden = false;
  vd.muted = true;
  let ultimo, estado = 'inicio';
  const desenhar = animado => {
    const main = renderizar(ultimo.modelo_dados, $('convite'), ultimo, { modo: 'editor', animar: animado, revelar });
    corDaPagina(main);
  };
  window.atualizarPrevia = async (c) => {
    ultimo = c;
    await montarVideo(c.modelo_dados, c.foto_url, c.ajuste, iniciaisCasal(c));
    telaAbrir(c, c.modelo_dados);
    // com o convite à mostra, só atualiza o conteúdo (sem repetir as animações a cada letra digitada)
    desenhar(estado !== 'convite');
  };
  const pararVideo = () => { vd.pause(); clearTimeout(tPular); $('pular').classList.remove('ver'); };
  window.irPara = (onde) => {
    if (!modeloAtual || !ultimo) return;
    if (onde === 'ver-convite' && estado === 'convite') return; // já está no convite: não repete as animações
    if (onde === 'convite' || onde === 'ver-convite') {
      if (estado === 'convite') { revelarOk(); desenhar(true); scrollTo({ top: 0, behavior: 'instant' }); return; }
      estado = 'convite'; $('abrir').classList.add('some'); desenhar(true); mostrarConvite(); return;
    }
    novaRevelacao(); mostrarAbertura(); desenhar(true);
    if (onde === 'inicio') {
      estado = 'inicio'; pararVideo(); vd.currentTime = modeloAtual.tipo === 'selo' ? .01 : 0; $('abrir').classList.remove('some');
    } else if (onde === 'foto') {
      estado = 'foto'; pararVideo(); $('abrir').classList.add('some');
      const tempo = modeloAtual.tipo === 'selo' ? 0 : modeloAtual.inicio / modeloAtual.fps + 1.4;
      vd.currentTime = Number.isFinite(vd.duration) ? Math.min(vd.duration - .05, tempo) : tempo;
    } else {
      estado = 'video'; $('abrir').classList.add('some'); vd.currentTime = 0; tocarVideo();
    }
  };
  $('abrir').onclick = () => { estado = 'video'; $('abrir').classList.add('some'); vd.currentTime = 0; tocarVideo({ som: true }); };
  vd.addEventListener('ended', () => { estado = 'convite'; });
  $('pular').addEventListener('click', () => { estado = 'convite'; });
  window.parent.postMessage({ tipo: 'previa-pronta' }, location.origin);
} else {
  let c;
  try {
    if (slug === 'exemplo') c = EXEMPLO;
    else {
      const r = await fetch(`/api/convites/${encodeURIComponent(slug)}`);
      if (!r.ok) throw new Error(r.status === 404 ? 'Convite não encontrado. Confira o link que você recebeu.' : 'Não foi possível abrir o convite agora. Tente de novo em instantes.');
      c = await r.json();
    }
  } catch (e) { $('estado').textContent = e.message; $('estado').classList.add('erro'); throw e; }

  let modelo = c.modelo_dados;
  if (!modelo) { const { modelos } = await carregarModelos(); modelo = modelos.find(m => m.id === c.modelo) || modelos[0]; }
  const casamento = ehCasamento(modelo);
  document.title = casamento ? `Casamento ${nomesCasal(c).join(' & ')}` : `${tituloDe(c)} | Convite`;
  await montarVideo(modelo, c.foto_url, c.ajuste, iniciaisCasal(c));
  telaAbrir(c, modelo);
  const main = renderizar(modelo, $('convite'), c, {
    modo: c.previa ? 'previa' : 'real', revelar,
    aoConfirmar: async corpo => {
      if (c.slug === 'exemplo') return;
      const r = await fetch('/api/rsvp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erro || 'A resposta não foi enviada. Verifique a internet e tente de novo.');
    },
  });
  corDaPagina(main);
  if (c.previa) faixaPrevia(c);
  $('estado').remove(); $('app').hidden = false;

  let musica;
  if (c.musica_url) { musica = new Audio(c.musica_url); musica.loop = true; }
  // abertura do casamento: o vídeo fica parado no envelope até a pessoa tocar no selo
  if (casamento) vd.addEventListener('loadeddata', () => { vd.currentTime = .01; }, { once: true });
  $('abrir').onclick = () => {
    $('abrir').classList.add('some'); setTimeout(() => $('abrir').remove(), 500);
    $('som').hidden = false;
    tocarVideo({ som: true });
  };
  vd.addEventListener('ended', () => { if (musica && !vd.muted) musica.play().catch(() => {}); });
  $('pular').addEventListener('click', () => { if (musica && !vd.muted) musica.play().catch(() => {}); });
  $('som').onclick = () => {
    const mudo = !vd.muted; vd.muted = mudo; if (musica) { musica.muted = mudo; if (!mudo && !mostrandoAbertura && musica.paused) musica.play().catch(() => {}); }
    $('ondas').style.display = mudo ? 'none' : ''; $('som').setAttribute('aria-label', mudo ? 'Ligar o som' : 'Desligar o som');
  };
}

// Faixa da prévia: aparece enquanto o convite não foi pago
function faixaPrevia(c) {
  let meu; try { meu = JSON.parse(localStorage.getItem('nsPedidos') || '{}')[c.slug]; } catch {}
  const f = $('faixa'); f.className = 'cv-faixa-previa';
  const txt = document.createElement('span');
  txt.innerHTML = '<b>Prévia do convite.</b> ';
  txt.append(meu || c.id ? 'Libere para compartilhar e receber confirmações.' : 'Este convite ainda não foi liberado.');
  f.append(txt);
  const bts = document.createElement('span'); bts.style.cssText = 'display:flex;gap:8px';
  if (meu) { const ed = document.createElement('a'); ed.className = 'sec'; ed.href = `/criar?editar=${c.slug}`; ed.textContent = 'Editar'; bts.append(ed); }
  if (meu && c.id) {
    const lib = document.createElement('a'); lib.textContent = `Liberar convite · ${reais(c.valor_centavos)}`;
    lib.href = CONFIG.checkoutUrl ? CONFIG.checkoutUrl + encodeURIComponent(c.id) : `/obrigado?pedido=${c.id}`;
    bts.append(lib);
  }
  f.append(bts);
}
