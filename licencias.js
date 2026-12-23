// Worship Sounds - compras y licencias (servidor propio en Supabase).
// tools/set-server.sh (repo worship-sounds-licensing) cambia esta línea:
const WS_SERVER = "https://wydayvywmqulnofvjcmr.supabase.co/functions/v1";

const WS_PRODUCTS = [
  { id: "daw", name: "Worship DAW", usd: 99, kind: "perpetual", desc: "El programa para grabar, editar y mezclar, para siempre. Probalo 3 meses gratis antes.", en: "Record, edit and mix, forever. Try it free for 3 months first." },
  { id: "vocal-rack", name: "Worship Vocal Rack", usd: 25, kind: "perpetual", desc: "Cadena completa para voces.", en: "Complete vocal chain." },
  { id: "vocal-tuner", name: "Worship Vocal Tuner", usd: 25, kind: "perpetual", desc: "Afinación automática y nota por nota.", en: "Automatic and note-by-note tuning." },
  { id: "choir", name: "WorshipChoir", usd: 25, kind: "perpetual", desc: "El coro de la congregación desde una sola voz.", en: "A congregation from a single voice." },
  { id: "guitar", name: "WorshipGuitar", usd: 25, kind: "perpetual", desc: "Amplificadores y pedalera para guitarra worship.", en: "Amps and pedalboard for worship guitar." },
  { id: "keys", name: "WorshipKeys", usd: 25, kind: "perpetual", desc: "Pianos, cuerdas, pads por tonalidad.", en: "Pianos, strings and pads in every key." },
  { id: "bass", name: "WorshipBass", usd: 25, kind: "perpetual", desc: "Bajos de sintetizador y eléctricos.", en: "Synth and electric basses." },
  { id: "drumms", name: "WorshipDrumms", usd: 25, kind: "perpetual", desc: "Batería con salas y swells.", en: "Drums with rooms and swells." },
  { id: "flow", name: "WorshipFlow", usd: 25, kind: "perpetual", desc: "Loops, transiciones y pads al tempo de la canción.", en: "Loops, transitions and pads at your song's tempo." },
  { id: "mastering", name: "WorshipMastering", usd: 25, kind: "perpetual", desc: "Mastering listo para streaming.", en: "Streaming-ready mastering." },
];

async function wsCall(fn, body) {
  try {
    // Funciones ws-* (viven en el proyecto de Activa)
    const r = await fetch(`${WS_SERVER}/ws-${fn}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json();
    return j;
  } catch (e) {
    return { ok: false, message: "No pudimos conectar con el servidor. Revisá tu conexión y probá de nuevo." };
  }
}

const wsPesos = (n) => "$ " + Math.round(n).toLocaleString("es-AR");
const wsDate = (iso) => new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
const wsEsc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const wsDateEn = (iso) => new Date(iso).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
// Mensajes del servidor (en español) para las páginas en inglés
const wsEn = (r, other) => ({ email: "Please enter a valid email.", key: "We couldn't find that license. Check that it is spelled correctly.", paypal: "PayPal is not available right now. Please message us on WhatsApp.", slow: "Too many attempts. Please wait a while and try again." }[r.code] || other);
