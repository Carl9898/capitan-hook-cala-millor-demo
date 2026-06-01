/* Capitan Hook — Cala Millor
   Data verified from Google Maps (1,192 reviews, 4.2★) + Restaurant Guru (12PM-11PM).
   Default lang: ES. */

const RECS = [
  { es:{n:"Calamares fritos", d:"Crujientes, recién hechos — los más pedidos en la barra."}, en:{n:"Fried calamari", d:"Crispy, freshly made — the most ordered at the bar."}, de:{n:"Frittierte Tintenfischringe", d:"Knusprig, frisch zubereitet — der Bar-Bestseller."} },
  { es:{n:"Aperol Spritz", d:"Frente al mar y con hielo — el clásico de la tarde."}, en:{n:"Aperol Spritz", d:"Facing the sea with ice — the evening classic."}, de:{n:"Aperol Spritz", d:"Direkt am Meer mit Eis — der Klassiker am Abend."} },
  { es:{n:"Sangría de la casa", d:"Bien fría, en jarra grande — para compartir al sol."}, en:{n:"House sangria", d:"Ice cold, in a big jug — made for sharing in the sun."}, de:{n:"Hauseigene Sangría", d:"Eiskalt, in der großen Karaffe — zum Teilen in der Sonne."} },
  { es:{n:"Patatas bravas", d:"Como deben ser — bravas picantes y alioli."}, en:{n:"Patatas bravas", d:"The way they should be — spicy brava sauce and alioli."}, de:{n:"Patatas Bravas", d:"So wie sie sein müssen — scharfe Bravas-Sauce und Alioli."} },
  { es:{n:"Pizza", d:"Honesta, masa fina, perfecta para dos."}, en:{n:"Pizza", d:"Honest, thin crust, perfect to share."}, de:{n:"Pizza", d:"Ehrlich, dünner Boden, perfekt zum Teilen."} },
  { es:{n:"Mojito", d:"Hierbabuena fresca, ron blanco, sin atajos."}, en:{n:"Mojito", d:"Fresh mint, white rum, no shortcuts."}, de:{n:"Mojito", d:"Frische Minze, weißer Rum, ohne Abkürzung."} }
];

const I18N = {
  es: {
    "nav.menu":"Recomendaciones","nav.gallery":"Imágenes","nav.story":"Sobre nosotros","nav.visit":"Visita",
    "cta.reserve":"Reservar",
    "hero.eyebrow":"Cala Millor · Mallorca",
    "hero.title":"Vistas al mar. Tapas. Cocktails.",
    "hero.sub":"Strand-Bar en primera línea de la playa de Cala Millor — calamares fritos, sangría fría, Aperol Spritz y vistas al Mediterráneo. Abierto todos los días.",
    "hero.reserve":"Llamar para reservar",
    "hero.call":"Llamar",
    "hero.hours":"Abierto todos los días · 12:00 – 23:00",
    "hero.rating":"★ 4,2 · 1.192 reseñas en Google",
    "gallery.kicker":"Imágenes",
    "gallery.title":"Así es Capitan Hook.",
    "gallery.note":"Imágenes de muestra — las cambiamos por fotos reales de vuestros platos y del local a petición.",
    "story.kicker":"Sobre nosotros",
    "story.title":"Pies en la arena, copa en la mano.",
    "story.p1":"Capitan Hook es la strand-bar de Cala Millor — terraza al borde del Mediterráneo, música, sol y la mejor sangría del paseo. Para una cerveza al sol, un Aperol al atardecer o una cena de tapas con los amigos.",
    "story.p2":"Calamares fritos, pizza, poke, patatas bravas, mojitos, vino y cócteles. Sencillo, fresco, sin complicaciones. Vista directa al mar, atención de toda la vida.",
    "story.statRating":"1.192 reseñas Google",
    "story.statPrice":"por persona",
    "menu.kicker":"Recomendaciones",
    "menu.title":"Lo que más gusta a nuestros clientes.",
    "menu.note":"La carta completa y los cócteles del día están en el local.",
    "visit.kicker":"Visita",
    "visit.title":"Paseig de la Mar — Cala Millor",
    "visit.hoursLabel":"Horario",
    "visit.hoursMain":"Todos los días · 12:00 – 23:00",
    "visit.hoursNote":"Horario actualizado en Google Maps. Bar de playa con terraza.",
    "visit.addressLabel":"Dirección",
    "visit.contactLabel":"Contacto",
    "visit.callCta":"Llamar para reservar",
    "footer.tag":"Strand-Bar · Cocktails · Cala Millor",
    "footer.findUs":"Dónde estamos",
    "footer.hours":"Horario",
    "footer.hoursLine":"Todos los días · 12:00 – 23:00",
    "footer.contact":"Contacto"
  },
  en: {
    "nav.menu":"Recommendations","nav.gallery":"Impressions","nav.story":"About","nav.visit":"Visit",
    "cta.reserve":"Book",
    "hero.eyebrow":"Cala Millor · Mallorca",
    "hero.title":"Sea views. Tapas. Cocktails.",
    "hero.sub":"Beach bar on the front line of Cala Millor — fried calamari, ice-cold sangria, Aperol Spritz and Mediterranean views. Open every day.",
    "hero.reserve":"Call to book",
    "hero.call":"Call",
    "hero.hours":"Open every day · 12:00 – 23:00",
    "hero.rating":"★ 4.2 · 1,192 Google reviews",
    "gallery.kicker":"Impressions",
    "gallery.title":"This is Capitan Hook.",
    "gallery.note":"Sample photos — happy to swap for real photos of your dishes and venue on request.",
    "story.kicker":"About",
    "story.title":"Feet in the sand, drink in hand.",
    "story.p1":"Capitan Hook is the beach bar of Cala Millor — a terrace right on the edge of the Mediterranean, music, sun and the best sangria on the promenade. For a beer in the sun, an Aperol at sunset, or a tapas dinner with friends.",
    "story.p2":"Fried calamari, pizza, poke, patatas bravas, mojitos, wine and cocktails. Simple, fresh, no fuss. Direct sea view, old-school service.",
    "story.statRating":"1,192 Google reviews",
    "story.statPrice":"per person",
    "menu.kicker":"Recommendations",
    "menu.title":"What our guests love.",
    "menu.note":"The full menu and cocktail of the day are available at the bar.",
    "visit.kicker":"Visit",
    "visit.title":"Paseig de la Mar — Cala Millor",
    "visit.hoursLabel":"Hours",
    "visit.hoursMain":"Every day · 12:00 – 23:00",
    "visit.hoursNote":"Up-to-date hours on Google Maps. Beach bar with terrace.",
    "visit.addressLabel":"Address",
    "visit.contactLabel":"Contact",
    "visit.callCta":"Call to book",
    "footer.tag":"Beach Bar · Cocktails · Cala Millor",
    "footer.findUs":"Find us",
    "footer.hours":"Hours",
    "footer.hoursLine":"Every day · 12:00 – 23:00",
    "footer.contact":"Contact"
  },
  de: {
    "nav.menu":"Empfehlungen","nav.gallery":"Eindrücke","nav.story":"Über uns","nav.visit":"Besuch",
    "cta.reserve":"Reservieren",
    "hero.eyebrow":"Cala Millor · Mallorca",
    "hero.title":"Meerblick. Tapas. Cocktails.",
    "hero.sub":"Strand-Bar in erster Reihe am Strand von Cala Millor — frittierte Tintenfischringe, eiskalte Sangría, Aperol Spritz und Mittelmeer-Blick. Täglich geöffnet.",
    "hero.reserve":"Anrufen zum Reservieren",
    "hero.call":"Anrufen",
    "hero.hours":"Täglich geöffnet · 12:00 – 23:00",
    "hero.rating":"★ 4,2 · 1.192 Google-Bewertungen",
    "gallery.kicker":"Eindrücke",
    "gallery.title":"So ist Capitan Hook.",
    "gallery.note":"Symbolbilder – auf Anfrage tauschen wir gegen echte Fotos eurer Gerichte und des Lokals.",
    "story.kicker":"Über uns",
    "story.title":"Füße im Sand, Glas in der Hand.",
    "story.p1":"Capitan Hook ist die Strand-Bar von Cala Millor — Terrasse direkt am Mittelmeer, Musik, Sonne und die beste Sangría an der Promenade. Für ein Bier in der Sonne, einen Aperol bei Sonnenuntergang oder ein Tapas-Dinner mit Freunden.",
    "story.p2":"Frittierte Tintenfischringe, Pizza, Poke, Patatas Bravas, Mojitos, Wein und Cocktails. Einfach, frisch, ohne Schnickschnack. Direkter Meerblick, Service wie früher.",
    "story.statRating":"1.192 Google-Bewertungen",
    "story.statPrice":"pro Person",
    "menu.kicker":"Empfehlungen",
    "menu.title":"Was unsere Gäste lieben.",
    "menu.note":"Die komplette Karte und der Cocktail des Tages stehen am Tresen bereit.",
    "visit.kicker":"Besuch",
    "visit.title":"Paseig de la Mar — Cala Millor",
    "visit.hoursLabel":"Öffnungszeiten",
    "visit.hoursMain":"Täglich · 12:00 – 23:00",
    "visit.hoursNote":"Aktuelle Öffnungszeiten auf Google Maps. Strand-Bar mit Terrasse.",
    "visit.addressLabel":"Adresse",
    "visit.contactLabel":"Kontakt",
    "visit.callCta":"Anrufen zum Reservieren",
    "footer.tag":"Strand-Bar · Cocktails · Cala Millor",
    "footer.findUs":"Wo wir sind",
    "footer.hours":"Öffnungszeiten",
    "footer.hoursLine":"Täglich · 12:00 – 23:00",
    "footer.contact":"Kontakt"
  }
};

let currentLang = 'es';

function applyI18n(lang){
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = I18N[lang] && I18N[lang][key];
    if (val) el.textContent = val;
  });
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.lang === lang);
  });
  renderRecs();
}

function renderRecs(){
  const grid = document.getElementById('recGrid');
  if (!grid) return;
  grid.innerHTML = RECS.map(r => {
    const t = r[currentLang] || r.es;
    return `<article class="rec-card"><h3>${t.n}</h3><p>${t.d}</p></article>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => applyI18n(b.dataset.lang));
  });

  const nav = document.createElement('nav');
  nav.className = 'mobile-nav';
  nav.innerHTML = `
    <a href="#empfehlungen" data-i18n="nav.menu">Recomendaciones</a>
    <a href="#eindruecke" data-i18n="nav.gallery">Imágenes</a>
    <a href="#historia" data-i18n="nav.story">Sobre nosotros</a>
    <a href="#visitanos" data-i18n="nav.visit">Visita</a>
    <a href="tel:+34971813107" class="btn btn-primary" data-i18n="cta.reserve">Reservar</a>
  `;
  document.body.appendChild(nav);
  const toggle = document.getElementById('navToggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.classList.remove('is-open');
    document.body.style.overflow = '';
  }));

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  document.getElementById('year').textContent = new Date().getFullYear();

  applyI18n('es');
});
