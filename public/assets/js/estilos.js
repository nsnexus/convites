// Os 10 estilos do convite. Cada um define cores, fontes e o "jeito" (data-estilo no CSS).
export const ESTILOS = [
  { id: 'classico',  nome: 'Clássico',      cores: { fundo: '#fbf7f0', texto: '#2b2118', destaque: '#a9814c' }, titulo: 'cormorant', corpo: 'Lato' },
  { id: 'princesa',  nome: 'Princesa',      cores: { fundo: '#fff1f6', texto: '#5b2340', destaque: '#e0628f' }, titulo: 'playfair',  corpo: 'Nunito' },
  { id: 'jardim',    nome: 'Jardim',        cores: { fundo: '#f2f6ee', texto: '#233a2a', destaque: '#5f8f52' }, titulo: 'cormorant', corpo: 'Karla' },
  { id: 'minimal',   nome: 'Minimalista',   cores: { fundo: '#ffffff', texto: '#141414', destaque: '#141414' }, titulo: 'montserrat', corpo: 'Manrope' },
  { id: 'neon',      nome: 'Neon',          cores: { fundo: '#0f0a22', texto: '#f4f1ff', destaque: '#ff3dcb' }, titulo: 'unbounded', corpo: 'Manrope' },
  { id: 'ingresso',  nome: 'Ingresso VIP',  cores: { fundo: '#1e2944', texto: '#f6f3ea', destaque: '#ffc63d' }, titulo: 'bebas',     corpo: 'Barlow' },
  { id: 'esportivo', nome: 'Esportivo',     cores: { fundo: '#0e4a2f', texto: '#ffffff', destaque: '#ffd400' }, titulo: 'bebas',     corpo: 'Barlow' },
  { id: 'hq',        nome: 'Quadrinhos',    cores: { fundo: '#ffe14d', texto: '#141414', destaque: '#e6232a' }, titulo: 'bangers',   corpo: 'Comic Neue' },
  { id: 'aquarela',  nome: 'Aquarela',      cores: { fundo: '#f7f1fb', texto: '#3b3355', destaque: '#8c7ae6' }, titulo: 'dancing',   corpo: 'Quicksand' },
  { id: 'rustico',   nome: 'Rústico',       cores: { fundo: '#ecdcc6', texto: '#3e2c1c', destaque: '#8b5e34' }, titulo: 'amatic',    corpo: 'Josefin Sans' },
  // Minimalistas
  { id: 'linho',     nome: 'Linho',         grupo: 'min', cores: { fundo: '#f6f4ef', texto: '#2a2a28', destaque: '#8a8578' }, titulo: 'cormorant', corpo: 'Manrope' },
  { id: 'mono',      nome: 'Monocromático', grupo: 'min', cores: { fundo: '#121212', texto: '#f2f2f2', destaque: '#f2f2f2' }, titulo: 'montserrat', corpo: 'Manrope' },
  { id: 'areia',     nome: 'Areia',         grupo: 'min', cores: { fundo: '#efe6da', texto: '#4a3f35', destaque: '#a87c5f' }, titulo: 'cormorant', corpo: 'Karla' },
  { id: 'salvia',    nome: 'Sálvia',        grupo: 'min', cores: { fundo: '#e9eee6', texto: '#2f3b32', destaque: '#6f8a69' }, titulo: 'playfair',  corpo: 'Karla' },
  { id: 'sereno',    nome: 'Sereno',        grupo: 'min', cores: { fundo: '#eef2f6', texto: '#1f2a37', destaque: '#4f6f8f' }, titulo: 'montserrat', corpo: 'Manrope' },
  { id: 'rose',      nome: 'Rosé',          grupo: 'min', cores: { fundo: '#f8efed', texto: '#4b3436', destaque: '#c0807b' }, titulo: 'cormorant', corpo: 'Nunito' },
  { id: 'grafite',   nome: 'Grafite',       grupo: 'min', cores: { fundo: '#f2f2f0', texto: '#1e1e1e', destaque: '#e2b93b' }, titulo: 'montserrat', corpo: 'Manrope' },
  { id: 'oliva',     nome: 'Oliva',         grupo: 'min', cores: { fundo: '#f4f1e8', texto: '#3a3a2a', destaque: '#6b6b3a' }, titulo: 'playfair',  corpo: 'Karla' },
  { id: 'lavanda',   nome: 'Lavanda',       grupo: 'min', cores: { fundo: '#f3f0f8', texto: '#352f45', destaque: '#8a78c2' }, titulo: 'fredoka',   corpo: 'Nunito' },
  { id: 'noite',     nome: 'Noite',         grupo: 'min', cores: { fundo: '#14182b', texto: '#e9ecf5', destaque: '#c9b37e' }, titulo: 'cormorant', corpo: 'Manrope' },
  // Casamento (página com rolagem animada)
  { id: 'cas-bordo',   nome: 'Bordô',  grupo: 'casamento', cores: { fundo: '#f5ebe6', texto: '#4a1c22', destaque: '#7a1f2b' }, titulo: 'greatvibes', corpo: 'Cormorant Garamond' },
  { id: 'cas-salvia',  nome: 'Sálvia', grupo: 'casamento', cores: { fundo: '#edf1e8', texto: '#36443a', destaque: '#7d9471' }, titulo: 'pinyon',     corpo: 'Cormorant Garamond' },
  { id: 'cas-rose',    nome: 'Rosé',   grupo: 'casamento', cores: { fundo: '#f6e9ee', texto: '#5a3b4a', destaque: '#b0718c' }, titulo: 'pinyon',     corpo: 'Cormorant Garamond' },
  { id: 'cas-marinho', nome: 'Marinho', grupo: 'casamento', cores: { fundo: '#eef0f4', texto: '#1d2540', destaque: '#a8843f' }, titulo: 'pinyon',     corpo: 'Cormorant Garamond' },
  { id: 'cas-marfim',  nome: 'Marfim', grupo: 'casamento', cores: { fundo: '#f8f4ec', texto: '#2f2a24', destaque: '#a6874f' }, titulo: 'italiana',   corpo: 'Cormorant Garamond' },
];

// Fontes de título que o cliente pode escolher.
// peso = o peso que a fonte realmente tem (evita o "negrito falso" que o navegador inventa).
export const FONTES = {
  cormorant: { nome: 'Elegante', css: "'Cormorant Garamond', serif", google: 'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600', peso: 600 },
  playfair:  { nome: 'Clássica', css: "'Playfair Display', serif", google: 'Playfair+Display:ital,wght@0,500;0,700;1,500;1,700', peso: 700 },
  bodoni:    { nome: 'Editorial', css: "'Bodoni Moda', serif", google: 'Bodoni+Moda:ital,wght@0,500;0,700;1,500', peso: 500 },
  cinzel:    { nome: 'Romana', css: "'Cinzel', serif", google: 'Cinzel:wght@500;700', peso: 500 },
  italiana:  { nome: 'Italiana', css: "'Italiana', serif", google: 'Italiana', peso: 400 },
  dancing:   { nome: 'Manuscrita', css: "'Dancing Script', cursive", google: 'Dancing+Script:wght@600;700', peso: 700 },
  greatvibes:{ nome: 'Caligrafia', css: "'Great Vibes', cursive", google: 'Great+Vibes', peso: 400 },
  pinyon:    { nome: 'Caligrafia fina', css: "'Pinyon Script', cursive", google: 'Pinyon+Script', peso: 400 },
  parisienne:{ nome: 'Romântica', css: "'Parisienne', cursive", google: 'Parisienne', peso: 400 },
  pacifico:  { nome: 'Divertida', css: "'Pacifico', cursive", google: 'Pacifico', peso: 400 },
  fredoka:   { nome: 'Infantil', css: "'Fredoka', sans-serif", google: 'Fredoka:wght@500;600;700', peso: 600 },
  lilita:    { nome: 'Festa', css: "'Lilita One', sans-serif", google: 'Lilita+One', peso: 400 },
  montserrat:{ nome: 'Moderna', css: "'Montserrat', sans-serif", google: 'Montserrat:wght@500;600;700;800', peso: 700 },
  unbounded: { nome: 'Futurista', css: "'Unbounded', sans-serif", google: 'Unbounded:wght@500;700', peso: 700 },
  abril:     { nome: 'Revista', css: "'Abril Fatface', serif", google: 'Abril+Fatface', peso: 400 },
  bebas:     { nome: 'Impacto', css: "'Bebas Neue', sans-serif", google: 'Bebas+Neue', peso: 400 },
  bangers:   { nome: 'Gibi', css: "'Bangers', cursive", google: 'Bangers', peso: 400 },
  amatic:    { nome: 'Artesanal', css: "'Amatic SC', cursive", google: 'Amatic+SC:wght@700', peso: 700 },
};
// fontes manuscritas: ficam melhores sem caixa alta e com um pouco mais de tamanho
export const FONTES_CURSIVAS = new Set(['dancing', 'greatvibes', 'pinyon', 'parisienne', 'pacifico']);
const CORPO_GOOGLE = { Lato: 'Lato:ital,wght@0,400;0,700;1,400', Nunito: 'Nunito:ital,wght@0,400;0,600;0,700;1,400', Karla: 'Karla:ital,wght@0,400;0,600;0,700;1,400', Manrope: 'Manrope:wght@400;600;700',
  Barlow: 'Barlow:ital,wght@0,400;0,600;0,700;1,400', 'Cormorant Garamond': 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600', 'Comic Neue': 'Comic+Neue:ital,wght@0,400;0,700;1,400', Quicksand: 'Quicksand:wght@400;600;700', 'Josefin Sans': 'Josefin+Sans:ital,wght@0,400;0,600;1,400' };

// Estilo sugerido para cada categoria da vitrine
export const ESTILO_DA_CATEGORIA = { '15-anos': 'princesa', futebol: 'esportivo', herois: 'hq', aventura: 'jardim', casamento: 'cas-bordo' };
export const ehCasamento = (modelo) => modelo?.tipo === 'selo' || modelo?.categoria === 'casamento';

export const estiloPorId = id => ESTILOS.find(e => e.id === id) || ESTILOS[0];

// mistura duas cores hex (t=0 -> a, t=1 -> b)
function mistura(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const luz = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255); return .2126 * r + .7152 * g + .0722 * b; };
// luminância relativa (WCAG) e qual texto contrasta mais sobre uma cor
const lumRel = h => { const v = [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
// texto sobre a cor de destaque: branco quando dá leitura; senão o tom escuro do próprio convite (fica mais elegante que preto puro)
const textoSobre = (h, escuro = '#141414') => { const L = lumRel(h); const esc = lumRel(escuro) < .06 ? escuro : '#141414'; return (1.05 / (L + .05)) >= 3.4 || (1.05 / (L + .05)) >= ((L + .05) / (lumRel(esc) + .05)) ? '#ffffff' : esc; };

// Aplica estilo + ajustes do cliente num elemento (variáveis CSS) e carrega as fontes
// marcar = false: só as variáveis (cores/fontes), sem data-estilo (usado na tela de abrir)
export function aplicarEstilo(el, pers = {}, { marcar = true } = {}) {
  const e = { ...estiloPorId(pers.estilo) };
  const fundo = pers.cores?.fundo || e.cores.fundo;
  const destaque = pers.cores?.destaque || e.cores.destaque;
  // texto: se o cliente mudou o fundo, escolhe claro/escuro pelo contraste
  const texto = pers.cores?.fundo ? (luz(fundo) > .5 ? '#1c1424' : '#f7f4fb') : e.cores.texto;
  const chaveFonte = FONTES[pers.fonte] ? pers.fonte : e.titulo, fonteT = FONTES[chaveFonte];
  if (marcar) { el.dataset.estilo = e.id; el.dataset.fonte = chaveFonte; }
  el.classList.toggle('f-cursiva', FONTES_CURSIVAS.has(chaveFonte));
  const v = {
    '--fundo': fundo, '--texto': texto, '--destaque': destaque,
    '--texto-2': mistura(texto, fundo, .35), '--linha': mistura(texto, fundo, .82),
    '--cartao': luz(fundo) > .5 ? mistura(fundo, '#ffffff', .65) : mistura(fundo, '#ffffff', .07),
    '--sobre-destaque': textoSobre(destaque, texto),
    '--destaque-suave': mistura(destaque, fundo, .82),
    '--f-titulo': fonteT.css, '--f-titulo-peso': String(fonteT.peso), '--f-corpo': `'${e.corpo}', system-ui, sans-serif`,
  };
  for (const [k, val] of Object.entries(v)) el.style.setProperty(k, val);
  carregarFontes([fonteT.google, CORPO_GOOGLE[e.corpo]]);
  // promessa que resolve quando a fonte do título chegou (ou depois de 1,6 s, para não travar)
  e.fontePronta = esperarFonte(`${fonteT.peso} 40px ${fonteT.css}`);
  return e;
}

export function esperarFonte(desc, limite = 1600) {
  if (!document.fonts?.load) return Promise.resolve();
  return Promise.race([document.fonts.load(desc).catch(() => {}), new Promise(ok => setTimeout(ok, limite))]);
}

const carregadas = new Set();
export function carregarFontes(lista) {
  const novas = lista.filter(f => f && !carregadas.has(f));
  if (!novas.length) return;
  novas.forEach(f => carregadas.add(f));
  if (!document.querySelector('link[data-pre-fontes]')) {
    for (const u of ['https://fonts.googleapis.com', 'https://fonts.gstatic.com']) { const p = document.createElement('link'); p.rel = 'preconnect'; p.href = u; if (u.includes('gstatic')) p.crossOrigin = ''; p.dataset.preFontes = ''; document.head.append(p); }
  }
  const l = document.createElement('link'); l.rel = 'stylesheet';
  l.href = `https://fonts.googleapis.com/css2?${novas.map(f => `family=${f}`).join('&')}&display=swap`;
  document.head.append(l);
}

// Personalização inicial de um convite novo
// estilo sugerido do modelo (casamentos combinam a página com as cores do vídeo)
export const estiloDoModelo = m => m?.estilo || ESTILO_DA_CATEGORIA[m?.categoria] || (m?.tipo === 'selo' ? 'cas-bordo' : 'classico');
export function personalizacaoPadrao(categoria) {
  return {
    estilo: ESTILO_DA_CATEGORIA[categoria] || 'classico', cores: { destaque: '', fundo: '' }, fonte: '',
    casal: { nome1: '', nome2: '', iniciais: '' }, encerramento: '',
    blocos: {
      contagem: true, mapa: true,
      convite: { texto: '', versiculo: '' },
      recepcao: { ativo: false, local: '', endereco: '', hora: '', mapaLink: '' },
      historia: { ativo: false, texto: '' },
      programacao: { ativo: false, itens: [{ hora: '', texto: '' }] },
      traje: { ativo: false, texto: '', cores: [], evitar: [] },
      presentes: { ativo: false, itens: [], pix: '', tamanhos: '', banco: '', link: '', texto: '' },
      rsvp: { ativo: true, criancas: true, limite: 6, prazo: '', restricoes: false },
      observacoes: { ativo: false, texto: '' },
    },
  };
}
