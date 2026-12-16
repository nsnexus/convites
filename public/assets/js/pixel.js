// Pixel da Meta (nsconvites). Carregado no <head> das páginas de venda: início, /criar e /obrigado.
// O convite em si (/c/...) não carrega o pixel, para não misturar os convidados com quem compra.
// Eventos: PageView em toda página; AddToCart ao salvar o pedido; InitiateCheckout ao mostrar o Pix;
// Purchase quando o pagamento confirma (uma vez por pedido, com o id do pedido como eventID).
(function () {
  var PIXEL_ID = '4254106168058964';
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  // nsPixel('Purchase', { value: 39.9, currency: 'BRL' }, 'id-do-pedido')
  // Com chave, o evento sai uma vez só por navegador (recarregar a página não conta de novo).
  window.nsPixel = function (evento, dados, chave) {
    try {
      if (chave) {
        var k = 'nsPx:' + evento + ':' + chave;
        try { if (localStorage.getItem(k)) return; localStorage.setItem(k, '1'); } catch (e) {}
        fbq('track', evento, dados || {}, { eventID: evento + '-' + chave });
      } else {
        fbq('track', evento, dados || {});
      }
    } catch (e) {}
  };
})();
