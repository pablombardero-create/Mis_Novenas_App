const SW_VERSION = "3.0.1-r2";
const CACHE_NAME = "novenas-cache-" + SW_VERSION; // ✅ cambia con cada versión
const ARCHIVOS = [
    "./index.html",
    // La política puede abrirse desde Ajustes aunque no haya conexión.
    "./privacidad.html",
    "./app.js",
    "./novenas.js",
    "./rosario.js",
    "./style.css",
    "./manifest.json",
    "./icono-192.png",
    "./icono-512.png",
    "./Portada1.jpg",
    "./Dolindo.jpg",
    "./SagradoCorazon.jpg",
    "./Jesus_Divina_Misericordia.jpg",
    "./EspirituSanto.jpg",
    "./AngelCustodio.jpg",
    "./Castidad.jpg",
    "./PadrePio.jpg",
    "./SantaTeresa.jpg",
    "./SanMiguel.png",
    "./VirgenRosario.jpg",
    "./Adviento.png",
    "./Gozosos.jpg",
    "./Dolorosos.jpg",
    "./Gloriosos.jpg",
    "./Luminosos.jpg"
];

// ─────────────────────────────────────────
// INSTALACIÓN Y ACTIVACIÓN
// ─────────────────────────────────────────

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ARCHIVOS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(cerrarAvisosWebAnteriores).then(() => self.clients.claim())
    );
});

// Responder desde caché si está disponible
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(cached => cached || fetch(event.request))
    );
});

async function cerrarAvisosWebAnteriores() {
    try {
        const avisos = await self.registration.getNotifications({ includeTriggered: true });
        for (const aviso of avisos) {
            if (aviso.tag.startsWith("novena_")) aviso.close();
        }
    } catch (error) {
        console.warn("No se pudieron cerrar los avisos web anteriores:", error);
    }
}
