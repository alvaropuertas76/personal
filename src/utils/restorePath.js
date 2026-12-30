// 404.html redirige a la portada con la ruta pedida en ?p=/ruta. Se restaura antes de cargar la app.
const { location, history } = window;
const match = location.search.match(/^\?p=(\/[^&]*)(?:&q=(.*))?$/);

if (match) {
  const restore = (text) => text.replace(/~and~/g, '&');
  // Una sola barra al principio: «//otra.web» sería la dirección de otro sitio
  const path = restore(match[1]).replace(/^[/\\]+/, '/');
  history.replaceState(null, '', path + (match[2] ? `?${restore(match[2])}` : '') + location.hash);
}
