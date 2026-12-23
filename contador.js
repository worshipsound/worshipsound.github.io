// Contador de visitas propio de Worship Sounds: sin cookies, sin IP, sin datos personales.
// Guarda solo un número al azar en este navegador para no contar dos veces a la misma persona.
(function () {
  if (location.hostname === "localhost") return;   // pruebas: no se cuentan
  // Los dispositivos del dueño no se cuentan: se marcan solos al entrar a estadisticas.html (o abriendo la web con ?nocontar=1).
  try {
    if (new URLSearchParams(location.search).get("nocontar") === "1") localStorage.setItem("ws_no", "1");
    if (localStorage.getItem("ws_no") || localStorage.getItem("ws_admin")) return;
  } catch (e) {}
  var TRACK = "https://wydayvywmqulnofvjcmr.supabase.co/functions/v1/ws-track";
  var v;
  try { v = localStorage.getItem("ws_v"); if (!v) { v = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem("ws_v", v); } }
  catch (e) { v = "sinlocal-" + String(Math.random()).slice(2); }
  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  if (/\/en\//.test(location.pathname)) page = "en-" + page;
  var q = new URLSearchParams(location.search);
  var src = q.get("utm_source") || (document.referrer && new URL(document.referrer).host !== location.host ? new URL(document.referrer).host : "");
  function send(e, pr) {
    var body = JSON.stringify({ v: v, p: page, e: e, pr: pr || q.get("p") || "", s: src });
    try { if (navigator.sendBeacon && navigator.sendBeacon(TRACK, new Blob([body], { type: "text/plain" }))) return; } catch (x) {}
    fetch(TRACK, { method: "POST", body: body, keepalive: true, headers: { "content-type": "text/plain" } }).catch(function () {});
  }
  send("view");
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a");
    if (!a || !a.href) return;
    var m = a.href.match(/\/download\/(Worship[A-Za-z]+)-[\d.]+-(mac|windows)/);
    if (m) return send("download", m[1] + "-" + m[2]);
    if (/(comprar|\/en\/buy)\.html/.test(a.href)) { var p = new URL(a.href).searchParams.get("p"); send("buy_click", p || ""); }
  }, true);
})();
