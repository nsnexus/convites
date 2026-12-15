import { Compositor, carregarModelos, fotoExemplo } from './compositor.js?v=528ded9f';
import { ligarSuporte, ligarPrecos, carregarConfig, CONFIG, reais } from './config.js?v=12104be8';

const $ = id => document.getElementById(id);
const [dados] = await Promise.all([carregarModelos(), carregarConfig()]);
ligarSuporte();
ligarPrecos();
const cats = new Map(dados.categorias.map(c => [c.id, c.nome]));
const preco = m => reais(m.tipo === 'selo' || m.categoria === 'casamento' ? CONFIG.precoCasamento : CONFIG.precoConvite);
const caminho = m => '/criar?modelo=' + encodeURIComponent(m.id);
const destaque = ['au29pc7z','h8z8lu2m','atelie10','c9803844','atelie19','atelie05','q6xr00ep']
  .map(id => dados.modelos.find(m => m.id === id)).filter(Boolean);
if (destaque.length < 3) destaque.splice(0, destaque.length, ...dados.modelos.slice(0, 6));
let pos = 0;
function folhear(passo) {
  pos = (pos + passo + destaque.length) % destaque.length;
  ['esquerda','centro','direita'].forEach((id,i) => {
    const m = destaque[(pos + i - 1 + destaque.length) % destaque.length];
    $(id).querySelector('img').src = m.poster;
    $(id).querySelector('img').alt = m.nome;
  });
  $('legenda').textContent = destaque[pos].nome;
}
$('esquerda').onclick = $('voltar').onclick = () => folhear(-1);
$('direita').onclick = $('avancar').onclick = () => folhear(1);
$('centro').onclick = () => abrir(destaque[pos]);
if (destaque.length) folhear(0);
else document.querySelector('.mostruario').hidden = true;

// Uma única prévia para a capa e o catálogo. Só baixa o vídeo sob demanda.
const dialogo = $('amostra'), video = $('heroVid');
let comp, atual, foto = fotoExemplo(), versao = 0;
function tocar() {
  video.play().catch(e => {
    if (e.name !== 'AbortError') $('erroFoto').textContent = 'Não foi possível reproduzir. Tente novamente.';
  });
}
async function abrir(m) {
  const n = ++versao;
  atual = m;
  $('amostraNome').textContent = m.nome;
  $('detalhe').textContent = cats.get(m.categoria) + ' · ' + preco(m);
  $('usar').href = caminho(m);
  $('erroFoto').textContent = '';
  dialogo.showModal();
  video.poster = m.poster;
  try {
    comp ??= new Compositor($('heroCanvas'), video, m);
    comp.trocarModelo(m);
    if (m.tipo === 'selo') await comp.definirIniciais('A & L');
    else comp.definirFoto(foto);
    if (n !== versao) {
      if (atual?.tipo === 'foto') comp.definirFoto(foto);
      return;
    }
  } catch {
    $('heroCanvas').hidden = true;
    video.hidden = false;
    video.controls = true;
    video.src = m.video;
  }
  $('teste').hidden = m.tipo === 'selo' || !video.hidden;
  tocar();
}
dialogo.querySelector('.fechar').onclick = () => dialogo.close();
dialogo.onclose = () => { ++versao; atual = null; video.pause(); };
$('repetir').onclick = () => { video.currentTime = 0; tocar(); };
$('enviarFoto').onclick = () => $('fotoTeste').click();
$('fotoTeste').onchange = async e => {
  const f = e.target.files[0], n = versao;
  if (!f) return;
  const url = URL.createObjectURL(f);
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    if (n !== versao) return;
    const s = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = im.width*s; c.height = im.height*s;
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    foto = c;
    comp.definirFoto(c);
    video.currentTime = Math.max(0, atual.inicio / atual.fps - .3);
    tocar();
    $('erroFoto').textContent = '';
    try { sessionStorage.setItem('fotoTeste', c.toDataURL('image/jpeg',.85)); }
    catch { $('erroFoto').textContent = 'Escolha a foto novamente ao personalizar.'; }
  } catch { $('erroFoto').textContent = 'Escolha uma imagem válida em JPG ou PNG.'; }
  finally { URL.revokeObjectURL(url); e.target.value = ''; }
};

const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
let categoria = '', fila, indice;
const trilho = $('galeriaModelos');
function lote() {
  const inicio = indice;
  for (const m of fila.slice(indice, indice+10)) {
    const card = document.createElement('article');
    card.className = 'galeria-card';
    card.innerHTML = '<button class="galeria-media"><img loading="lazy" alt=""><span aria-hidden="true"></span></button><div class="galeria-texto"><h3></h3><p></p><a>Personalizar →</a></div>';
    card.querySelector('img').src = m.poster;
    card.querySelector('button').setAttribute('aria-label','Ver abertura de ' + m.nome);
    card.querySelector('button').onclick = () => abrir(m);
    card.querySelector('h3').textContent = m.nome;
    card.querySelector('p').textContent = cats.get(m.categoria) + ' · ' + preco(m);
    card.querySelector('a').href = caminho(m);
    trilho.append(card);
    indice++;
  }
  $('mais').hidden = indice >= fila.length;
  if (inicio) trilho.children[inicio].querySelector('button').focus();
}
function filtrar() {
  const q = normal($('busca').value);
  fila = dados.modelos.filter(m => (!categoria || categoria === m.categoria) &&
    normal(m.nome + ' ' + cats.get(m.categoria)).includes(q));
  indice = 0;
  trilho.replaceChildren();
  $('modelosResumo').textContent = fila.length ? fila.length + (fila.length === 1 ? ' modelo' : ' modelos') : 'Nenhum resultado. Tente outro nome ou selecione Todos.';
  lote();
}
for (const c of [{ id:'', nome:'Todos' }, ...dados.categorias]) {
  const b = document.createElement('button');
  b.textContent = c.nome;
  b.setAttribute('aria-pressed',String(!c.id));
  b.onclick = () => {
    categoria = c.id;
    for (const outro of $('filtrosModelos').children) outro.setAttribute('aria-pressed',String(outro === b));
    filtrar();
  };
  $('filtrosModelos').append(b);
}
$('busca').oninput = filtrar;
$('mais').onclick = lote;
filtrar();
