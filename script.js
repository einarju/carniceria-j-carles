/* =====================================================
   CARNICERÍA J. CARLES – script.js
   ===================================================== */

/* ====================================================
   i18n – LANGUAGE SWITCHER
   ==================================================== */
const translations = {
  ca: {
    nav_about: "Nosaltres",
    nav_products: "Productes",
    nav_latin: "Talls Llatinoamericans",
    nav_why: "Per Què Nosaltres",
    nav_contact: "Horari i Contacte",
    nav_cta: "Truca'ns",

    hero_title: "La Carnisseria\nde Sempre",
    hero_sub: "Carns fresques de primera qualitat. Especialistes en talls llatinoamericans. Negoci familiar amb passió pel bon producte.",
    hero_cta1: "Veure Productes",
    hero_cta2: "Truca'ns",
    hero_badge1: "Família des del primer dia",
    hero_badge2: "Talls Llatinoamericans",
    hero_badge3: "Obert tots els dies",

    about_label: "La Nostra Història",
    about_title: "Una Família,\nUna Passió",
    about_lead: "A Carnisseria J. Carles portem anys servint els veïns de Granollers amb la mateixa il·lusió del primer dia: oferir-te la millor carn, tallada amb cura i coneixement.",
    about_body1: "Som un negoci familiar compromès amb la qualitat i la frescor. Cada peça que trobes al nostre mostrador arriba seleccionada amb criteri: sabem el que busques perquè som els teus veïns, la teva carnisseria de confiança.",
    about_body2: "La nostra especialitat són els talls llatinoamericans — entraña, asado de tira, vacío, churrasco i més — productes que hem incorporat amb autèntica dedicació per satisfer tota la comunitat de Granollers.",
    floater_years: "anys d'\nexperiència",
    val1_title: "Frescor diària",
    val1_desc: "Producte fresc cada matí",
    val2_title: "Negoci familiar",
    val2_desc: "Tracte proper i de confiança",
    val3_title: "Especialitat llatina",
    val3_desc: "Talls autèntics llatinoamericans",

    prod_label: "El Nostre Catàleg",
    prod_title: "Els Nostres Productes",
    prod_intro: "Carns fresques de primera qualitat, seleccionades cada dia per a la teva taula.",
    prod_1: "Vedella",
    prod_1_desc: "Filets, entrecots, redó, agulla, falda i més. Talls tendres i saborosos per a tots els plats.",
    prod_2: "Porc",
    prod_2_desc: "Costelles, panceta, llom, secret, filet i tot el porc ibèric que necessita la teva recepta.",
    prod_3: "Xai",
    prod_3_desc: "Cuixa, espatlla, costelles i costellar. Ideal per al forn o la brasa del cap de setmana.",
    prod_4: "Pollastre",
    prod_4_desc: "Pollastre sencer, cuixes, pits i ales. Fresc, de qualitat, a punt per cuinar.",
    prod_5: "Talls Llatinoamericans",
    prod_5_desc: "Entraña, asado de tira, vacío, churrasco, matambre i més. La nostra passió i especialitat.",
    prod_6: "Embotits",
    prod_6_desc: "Chorizo criollo, llonganisses, xoriços artesans i una varietat d'embotits seleccionats.",
    prod_7: "Preparats per Rostir",
    prod_7_desc: "Tot a punt per a la barbacoa: brochetes, pinchos, costelles marinades i preparats de la casa.",
    prod_8: "Hamburgueses Artesanes",
    prod_8_desc: "Elaborades al dia amb carn picada fresca. Sense conservants, amb tot el sabor autèntic.",
    featured_ribbon: "Especialitat",
    prod_see_more: "Veure més →",

    latin_label: "Especialitat de la Casa",
    latin_title: "Talls Llatinoamericans",
    latin_intro: "Som apassionats de la cultura de l'asado i la graella. A J. Carles trobaràs els talls que fan gran la cuina llatinoamericana — tallats amb precisió, a punt per a la brasa.",
    cut_1: "Entraña",
    cut_1_desc_long: "El tall estrella de la graella argentina. Saborosa, sucosa i amb una textura única que enamora els amants de la brasa. Es cuina volta i volta a foc viu.",
    cut_2: "Asado de Tira",
    cut_2_desc_long: "Les costelles tallades transversalment, icona de l'asado argentí. Requereixen temps i foc lent. El resultat: una carn de sabor profund, tendra i amb caràcter.",
    cut_3: "Vacío",
    cut_3_desc_long: "Tall de falda amb sabor intens i textura envoltant. Molt apreciat a l'Argentina i l'Uruguai. A la graella desenvolupa tota la seva riquesa de matisos.",
    cut_4: "Churrasco",
    cut_4_desc_long: "Làmines fines de vedella o porc, perfectes per a la planxa o la graella ràpida. El favorit de les famílies llatinoamericanes per la seva versatilitat i rapidesa de cocció.",
    cut_matambre: "Matambre",
    cut_matambre_desc: "La peça entre la pell i les costelles. Fi, saborós, ideal per farcir, enrotllar i cuinar a la brasa o al forn. Un tresor de la gastronomia del Riu de la Plata.",
    tag_grill: "Graella",
    tag_argentina: "Argentina",
    tag_slow_grill: "Brasa lenta",
    tag_classic: "Clàssic",
    tag_intense: "Intens",
    tag_griddle: "Planxa",
    tag_quick: "Ràpid",
    tag_oven_grill: "Forn / Brasa",
    tag_stuffed: "Farcit",
    cta_special_title: "Busques un tall especial?",
    cta_special_desc: "Pregunta'ns. Podem preparar i reservar el tall que necessites per al teu asado, festa o celebració.",
    cta_special_btn: "Truca i demana el teu tall",
    also_offer: "També oferim productes llatins",
    tag_pork_ribs: "Costelles de Porc",
    tag_latin_cheese: "Formatge Llatí",
    tag_plantain: "Plàtan Mascle",
    tag_corn: "Blat de Moro Mote",
    tag_drinks: "Begudes Llatines",

    why_label: "Per Què Nosaltres",
    why_title: "El Nostre Compromís",
    why_1_title: "Fresc Cada Dia",
    why_1_desc: "Rebem i preparem el producte fresc cada matí. El que veus al mostrador està en el seu punt òptim. Sense congelats, sense dreceres.",
    why_2_title: "Tradició Familiar",
    why_2_desc: "Som un negoci de barri, amb noms i cares conegudes. T'assessorem, et recomanem el millor tall i et tractem com de la família.",
    why_3_title: "Tall a la Teva Mida",
    why_3_desc: "Tallem com ho necessites: gruix, pes, presentació. Si tens una recepta especial al cap, digues-nos com vols la peça i ho fem.",
    why_4_title: "Qualitat Reconeguda",
    why_4_desc: "Els nostres clients repeteixen perquè noten la diferència. La millor carn, els millors embotits, les millors hamburgueses artesanes de Granollers.",
    why_5_title: "Especialistes Llatins",
    why_5_desc: "Som referència a Granollers per a la comunitat llatinoamericana. Entraña, asado de tira, vacío… sabem el que busques i com preparar-ho.",
    why_6_title: "Oberts Tots els Dies",
    why_6_desc: "De dilluns a diumenge, de 9:00 a 14:30. Festius inclosos. Perquè les ganes de menjar bé no entenen de dies de la setmana.",

    contact_label: "On Som",
    contact_title: "Horari i Contacte",
    hours_title: "Horari",
    every_day: "Tots els dies",
    holidays: "Festius",
    open_status: "Obert",
    open_all_year: "Obert tots els dies de l'any",
    address_title: "Adreça",
    how_to_arrive: "Com arribar →",
    phone_title: "Telèfon",
    also_whatsapp: "També per WhatsApp",
    open_maps: "Obrir a Google Maps",

    footer_tagline: "La carnisseria familiar de Granollers.\nQualitat artesana, talls llatinoamericans.",
    footer_nav_title: "Navegació",
    footer_latin_link: "Talls Llatins",
    footer_contact_title: "Contacte",
    footer_hours: "Tots els dies 9:00–14:30",
    footer_rights: "Tots els drets reservats",
  },
  es: {
    nav_about: "Nosotros",
    nav_products: "Productos",
    nav_latin: "Cortes Latinoamericanos",
    nav_why: "Por Qué Nosotros",
    nav_contact: "Horario y Contacto",
    nav_cta: "Llámanos",

    hero_title: "La Carnicería\nde Toda la Vida",
    hero_sub: "Carnes frescas de primera calidad. Especialistas en cortes latinoamericanos. Negocio familiar con pasión por el buen producto.",
    hero_cta1: "Ver Productos",
    hero_cta2: "Llámanos",
    hero_badge1: "Familia desde el primer día",
    hero_badge2: "Cortes Latinoamericanos",
    hero_badge3: "Abierto todos los días",

    about_label: "Nuestra Historia",
    about_title: "Una Familia,\nUna Pasión",
    about_lead: "En Carnicería J. Carles llevamos años sirviendo a los vecinos de Granollers con la misma ilusión del primer día: ofrecerte la mejor carne, cortada con cariño y conocimiento.",
    about_body1: "Somos un negocio familiar comprometido con la calidad y la frescura. Cada pieza que encuentras en nuestro mostrador llega seleccionada con criterio: sabemos lo que buscas porque somos tus vecinos, tu carnicería de confianza.",
    about_body2: "Nuestra especialidad son los cortes latinoamericanos — entraña, asado de tira, vacío, churrasco y más — productos que hemos incorporado con auténtica dedicación para satisfacer a toda la comunidad de Granollers.",
    floater_years: "años de\nexperiencia",
    val1_title: "Frescura diaria",
    val1_desc: "Producto fresco cada mañana",
    val2_title: "Negocio familiar",
    val2_desc: "Trato cercano y de confianza",
    val3_title: "Especialidad latina",
    val3_desc: "Cortes auténticos latinoamericanos",

    prod_label: "Nuestro Catálogo",
    prod_title: "Nuestros Productos",
    prod_intro: "Carnes frescas de primera calidad, seleccionadas cada día para tu mesa.",
    prod_1: "Ternera",
    prod_1_desc: "Filetes, entrecots, redondo, aguja, falda y más. Cortes tiernos y sabrosos para todos los platos.",
    prod_2: "Cerdo",
    prod_2_desc: "Costillas, panceta, lomo, secreto, solomillo y todo el cerdo ibérico que tu receta necesita.",
    prod_3: "Cordero",
    prod_3_desc: "Pierna, paletilla, chuletas y costillar. Ideal para el horno o la brasa del fin de semana.",
    prod_4: "Pollo",
    prod_4_desc: "Pollo entero, muslos, pechugas y alitas. Fresco, de calidad, a punto para cocinar.",
    prod_5: "Cortes Latinoamericanos",
    prod_5_desc: "Entraña, asado de tira, vacío, churrasco, matambre y más. Nuestra pasión y especialidad.",
    prod_6: "Embutidos",
    prod_6_desc: "Chorizo criollo, longanizas, chorizos artesanos y una variedad de embutidos seleccionados.",
    prod_7: "Preparados para Asar",
    prod_7_desc: "Todo listo para la barbacoa: brochetas, pinchos, costillas marinadas y preparados de la casa.",
    prod_8: "Hamburguesas Artesanas",
    prod_8_desc: "Elaboradas en el día con carne picada fresca. Sin conservantes, con todo el sabor auténtico.",
    featured_ribbon: "Especialidad",
    prod_see_more: "Ver más →",

    latin_label: "Especialidad de la Casa",
    latin_title: "Cortes Latinoamericanos",
    latin_intro: "Somos apasionados de la cultura del asado y la parrilla. En J. Carles encontrarás los cortes que hacen grande la cocina latinoamericana — cortados con precisión, listos para la brasa.",
    cut_1: "Entraña",
    cut_1_desc_long: "El corte estrella de la parrilla argentina. Sabrosa, jugosa y con una textura única que enamora a los amantes de la brasa. Se cocina vuelta y vuelta a fuego vivo.",
    cut_2: "Asado de Tira",
    cut_2_desc_long: "Las costillas cortadas transversalmente, icono del asado argentino. Requieren tiempo y fuego lento. El resultado: una carne de sabor profundo, tierna y con carácter.",
    cut_3: "Vacío",
    cut_3_desc_long: "Corte de falda con sabor intenso y textura envolvente. Muy apreciado en Argentina y Uruguay. A la parrilla desarrolla toda su riqueza de matices.",
    cut_4: "Churrasco",
    cut_4_desc_long: "Láminas finas de ternera o cerdo, perfectas para la plancha o parrilla rápida. El favorito de las familias latinoamericanas por su versatilidad y rapidez de cocción.",
    cut_matambre: "Matambre",
    cut_matambre_desc: "La pieza entre el cuero y las costillas. Fino, sabroso, ideal para rellenar, enrollar y cocinar a la brasa o al horno. Un tesoro de la gastronomía del Río de la Plata.",
    tag_grill: "Parrilla",
    tag_argentina: "Argentina",
    tag_slow_grill: "Brasa lenta",
    tag_classic: "Clásico",
    tag_intense: "Intenso",
    tag_griddle: "Plancha",
    tag_quick: "Rápido",
    tag_oven_grill: "Horno / Brasa",
    tag_stuffed: "Relleno",
    cta_special_title: "¿Buscas un corte especial?",
    cta_special_desc: "Pregúntanos. Podemos preparar y reservar el corte que necesitas para tu asado, fiesta o celebración.",
    cta_special_btn: "Llama y pide tu corte",
    also_offer: "También ofrecemos productos latinos",
    tag_pork_ribs: "Costillas Cerdo",
    tag_latin_cheese: "Queso Latino",
    tag_plantain: "Plátano Macho",
    tag_corn: "Maíz Mote",
    tag_drinks: "Bebidas Latinas",

    why_label: "Por Qué Nosotros",
    why_title: "Nuestro Compromiso",
    why_1_title: "Frescura Cada Día",
    why_1_desc: "Recibimos y preparamos el producto fresco cada mañana. Lo que ves en el mostrador está en su punto óptimo. Sin congelados, sin atajos.",
    why_2_title: "Tradición Familiar",
    why_2_desc: "Somos un negocio de barrio, con nombres y caras conocidas. Te asesoramos, te recomendamos el mejor corte y te tratamos como de la familia.",
    why_3_title: "Corte a tu Medida",
    why_3_desc: "Cortamos como lo necesitas: grosor, peso, presentación. Si tienes una receta especial en mente, dinos cómo quieres la pieza y lo hacemos.",
    why_4_title: "Calidad Reconocida",
    why_4_desc: "Nuestros clientes repiten porque notan la diferencia. La mejor carne, los mejores embutidos, las mejores hamburguesas artesanas de Granollers.",
    why_5_title: "Especialistas Latinos",
    why_5_desc: "Somos referencia en Granollers para la comunidad latinoamericana. Entraña, asado de tira, vacío… sabemos lo que buscas y cómo prepararlo.",
    why_6_title: "Abiertos Todos los Días",
    why_6_desc: "De lunes a domingo, de 9:00 a 14:30. Festivos incluidos. Porque las ganas de comer bien no entienden de días de la semana.",

    contact_label: "Dónde Estamos",
    contact_title: "Horario y Contacto",
    hours_title: "Horario",
    every_day: "Todos los días",
    holidays: "Festivos",
    open_status: "Abierto",
    open_all_year: "Abierto todos los días del año",
    address_title: "Dirección",
    how_to_arrive: "Cómo llegar →",
    phone_title: "Teléfono",
    also_whatsapp: "También por WhatsApp",
    open_maps: "Abrir en Google Maps",

    footer_tagline: "La carnicería familiar de Granollers.\nCalidad artesana, cortes latinoamericanos.",
    footer_nav_title: "Navegación",
    footer_latin_link: "Cortes Latinos",
    footer_contact_title: "Contacto",
    footer_hours: "Todos los días 9:00–14:30",
    footer_rights: "Todos los derechos reservados",
  }
};

var currentLang = localStorage.getItem('lang') || 'ca';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach(function(btn) {
  btn.addEventListener('click', function() { applyLang(btn.dataset.lang); });
});

applyLang(currentLang);

(function () {
  'use strict';

  /* ---- DOM refs ---- */
  const navbar       = document.getElementById('navbar');
  const burger       = document.getElementById('burger');
  const navPanel     = document.getElementById('navPanel');
  const navOverlay   = document.getElementById('navOverlay');
  const navPanelClose = document.getElementById('navPanelClose');
  const panelLinks   = document.querySelectorAll('.nav-panel-link');
  const backToTop    = document.getElementById('backToTop');

  /* ====================================================
     NAVBAR — scroll state (solid background, no backdrop-filter)
     ==================================================== */
  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar(); // run once on load

  /* ====================================================
     MOBILE MENU
     Panel: position:fixed, inset:0, z-index:200
     Overlay: position:fixed, inset:0, z-index:150
     No backdrop-filter anywhere in this flow
     ==================================================== */
  function openMenu() {
    navPanel.classList.add('open');
    navOverlay.classList.add('active');
    burger.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navPanel.classList.remove('open');
    navOverlay.classList.remove('active');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (navPanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navPanelClose.addEventListener('click', closeMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close on panel link click
  panelLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navPanel.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ====================================================
     BACK TO TOP BUTTON
     ==================================================== */
  function updateBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ====================================================
     SCROLL-IN ANIMATIONS (IntersectionObserver)
     ==================================================== */
  const animatedEls = document.querySelectorAll(
    '.producto-card, .corte-card, .porque-card, ' +
    '.info-block, .nosotros-value, .hero-badge, ' +
    '.nosotros-image-col, .nosotros-text-col, ' +
    '.tambien-ofrecemos'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach(function (el, i) {
      el.classList.add('fade-in');
      // stagger siblings in same parent
      var siblings = el.parentElement.querySelectorAll(
        '.producto-card, .corte-card, .porque-card, .info-block, .nosotros-value'
      );
      siblings.forEach(function (sib, idx) {
        if (sib === el) {
          var delay = Math.min(idx * 80, 300);
          el.style.transitionDelay = delay + 'ms';
        }
      });
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    animatedEls.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  /* ====================================================
     SMOOTH SCROLL for anchor links (fallback for older browsers)
     ==================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var navH = parseInt(getComputedStyle(document.documentElement)
                          .getPropertyValue('--nav-height'), 10) || 72;
      var top = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ====================================================
     ACTIVE NAV LINK HIGHLIGHT on scroll
     ==================================================== */
  var sections = document.querySelectorAll('section[id]');
  var navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      if (
        scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight
      ) {
        navLinks.forEach(function (link) {
          link.style.color = '';
          link.style.background = '';
        });
        var active = document.querySelector('.nav-link[href="#' + section.id + '"]');
        if (active) {
          active.style.color = '#fff';
          active.style.background = 'rgba(255,255,255,0.12)';
        }
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

})();
