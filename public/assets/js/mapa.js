// Botão "Como chegar": usa o link do Google Maps colado pelo cliente (ponto exato);
// sem link, faz uma busca no Maps com o nome do local + endereço.
const HOSTS = /^(maps\.app\.goo\.gl|goo\.gl|g\.co|maps\.google\.[a-z.]+|(www\.)?google\.[a-z.]+|(www\.)?waze\.com|ul\.waze\.com|maps\.apple\.com)$/i;

// aceita o texto que o Maps copia ao compartilhar ("Nome\nEndereço\nhttps://maps.app.goo.gl/...") e pega só o link
export function linkMapaValido(v) {
  const achado = String(v || '').match(/https?:\/\/[^\s<>"']+/i);
  if (!achado) return '';
  try {
    const u = new URL(achado[0]);
    if (!HOSTS.test(u.hostname)) return '';
    // em google.com só vale página de mapa (não qualquer busca)
    if (/(^|\.)google\./i.test(u.hostname) && !/^maps\./i.test(u.hostname) && !u.pathname.startsWith('/maps')) return '';
    if (u.hostname === 'goo.gl' && !u.pathname.startsWith('/maps')) return '';
    return u.href.slice(0, 500);
  } catch { return ''; }
}

export function urlMapa(local, endereco, link) {
  return linkMapaValido(link) || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([local, endereco].map(s => String(s || '').trim()).filter(Boolean).join(', '))}`;
}

// o endereço parece ter a cidade? tem a sigla do estado (", PA", "- PA", "/PA") ou rua, número, bairro e cidade (4 partes)
export const enderecoTemCidade = e => {
  const s = String(e || '').trim();
  if (/(^|[\s,/–—-])(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)\.?$/i.test(s) && /[,/–—-]/.test(s)) return true;
  return s.split(/\s*[,–—/]\s*|\s+-\s+/).filter(x => x.trim()).length >= 4;
};
