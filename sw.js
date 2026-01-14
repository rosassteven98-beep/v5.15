const CACHE_NAME = 'readoro-v5.15';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon.png',
    './img_rect_v3.jpg',
    './img_caps.png',
    './img_mediopunto.jpg',
    './gallery_circular_indirecta.jpg',
    './gallery_rect_esmeril.jpg',
    './gallery_herreria_redondas.jpg',
    './gallery_mediopunto_esmeril.jpg',
    './gallery_rect_dobleesmeril.jpg',
    './gallery_personalizado.jpg',
    './gallery_logotipos.jpg',
    './gallery_mediocirculo.jpg',
    './gallery_capsula_esmeril.jpg',
    './gallery_herreria.jpg',
    './gallery_circular_esmeril1.jpg',
    './gallery_circular_esmeril2.jpg',
    './gallery_kitty1.jpg',
    './gallery_kitty2.jpg',
    './gallery_stitch1.jpg',
    './gallery_stitch2.jpg',
    './gallery_organico_repisa.jpg',
    './gallery_capsula_herreria.jpg',
    './gallery_vogue.jpg',
    './gallery_lunas_dome.jpg',
    './gallery_duo_rectangular.jpg',
    './gallery_risesun.jpg',
    './gallery_esquinas_redondeadas.jpg',
    './gallery_mountain.jpg',
    './gallery_duo_mediocirculo.jpg',
    './gallery_branche.jpg',
    './gallery_mediopunto_rosa.jpg',
    './gallery_diametro_decorativo.jpg',
    './gallery_amanecer.jpg',
    './gallery_taches.jpg',
    './gallery_demipointe_parota.jpg',
    './gallery_paradis.jpg',
    './gallery_rect_herreria.jpg',
    './gallery_marco_parota.jpg',
    './gallery_linux.jpg',
    './gallery_herreria_collection.jpg',
    './gallery_diametro_vicel.jpg',
    './gallery_rect_herreria_2.jpg',
    './gallery_krono.jpg',
    './gallery_marte.jpg',
    './gallery_mediopunto_flotado.jpg',
    './gallery_nube.jpg',
    './gallery_june.jpg',
    './gallery_rocket.jpg',
    './gallery_petit_redondeadas.jpg',
    './gallery_mountain.jpg',
    './price_list_circ.png',
    './price_list_rect.png',
    './price_list_capsula.png',
    // Note: External Tailwind CDN will not be cached by this simple SW strategy 
    // effectively for offline use unless we download it, but this covers app shell.
    'https://cdn.tailwindcss.com'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => response || fetch(event.request))
    );
});
