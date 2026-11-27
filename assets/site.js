'use strict';

const one = (selector) => document.querySelector(selector);
const many = (selector) => [...document.querySelectorAll(selector)];

const menuButton = one('.menu-toggle');
const menu = one('.nav');
const mobile = matchMedia('(max-width: 1039px)');

function setMenu(open) {
  menu.dataset.open = String(open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
}

menuButton.addEventListener('click', () => setMenu(menu.dataset.open !== 'true'));
menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  if (mobile.matches && link.hash && link.pathname === location.pathname) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    }
  }
  setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.dataset.open === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
mobile.addEventListener('change', () => setMenu(false));

const physical = [
  { title: 'Nutrición', icon: '◈', intro: 'Organiza tus comidas alrededor de los entrenamientos.', details: ['Si entrenas después del colegio, acuerda en casa qué llevar para comer y cuándo tendrás tiempo para hacerlo. Deja listo lo que puedas la noche anterior.', 'Cuéntale a tu familia si sueles llegar con hambre a la práctica o si alguna comida te incomoda al jugar. Pueden revisar juntos tu horario y buscar orientación si la necesitan.'] },
  { title: 'Descanso', icon: '☾', intro: 'Hazle espacio al sueño y a los días de pausa.', details: ['Anota cuándo entrenas, juegas y estudias para encontrar espacios de descanso en tu semana.', 'Si el cansancio se acumula, cuéntale a un adulto de confianza y revisa con tu entrenador cómo se está repartiendo la carga.'] },
  { title: 'Prevención de lesiones', icon: '✚', intro: 'Calienta con el equipo y avisa si algo duele.', details: ['Llega con tiempo para hacer el calentamiento progresivo que guía tu entrenador y pídele que te muestre la técnica si tienes dudas con un movimiento.', 'Si sientes dolor durante la práctica, detente y avisa al entrenador y a tu familia para valorar qué hacer.'] },
  { title: 'Hidratación', icon: '◒', intro: 'Ten agua a mano durante todo el entrenamiento.', details: ['Lleva tu botella y toma agua antes, durante y después de jugar. Aprovecha las pausas del entrenamiento para beber.', 'En días de mucho calor, sigue las pausas de hidratación del equipo y habla con tu entrenador si necesitas una pausa adicional.'] },
  { title: 'Recuperación', icon: '⟳', intro: 'Aprende a bajar el ritmo después de partidos y prácticas.', details: ['Después del partido, vuelve a tus rutinas de alimentación, hidratación y sueño. Si tienes otro partido pronto, revisa el calendario con tu entrenador.', 'Si vienes de una lesión, acuerda el regreso con el profesional de salud que te acompaña y comparte el plan con tu entrenador.'] }
];

const mental = [
  { title: 'Manejo de la presión', icon: '◎', intro: 'Pon el foco en lo que puedes hacer en la próxima jugada.', details: ['Antes del partido, elige una acción concreta y a tu alcance. Por ejemplo, «voy a avisar cuando quede libre» o «voy a volver a mi posición al perder el balón».', 'Pregúntale al entrenador qué espera de ti. Tener una instrucción clara puede ayudarte a ordenar lo que quieres hacer en la cancha.'] },
  { title: 'Ansiedad', icon: '∿', intro: 'Encuentra palabras para contar cómo te sientes antes de competir.', details: ['Puedes empezar por decir «me pongo muy nervioso antes de entrar» y contar en qué momento se vuelve más difícil. Escoge a alguien con quien te sientas en confianza.', 'Si esto se repite y afecta tu sueño, el colegio o las ganas de jugar, busca apoyo de un adulto de confianza para hablar con un profesional de salud mental.'] },
  { title: 'Autoestima', icon: '✧', intro: 'Reconoce lo que estás aprendiendo, incluso en días difíciles.', details: ['Después de entrenar, nombra algo que hiciste bien y algo que quieras seguir practicando. Puede ser un gesto con un compañero o una jugada que intentaste por primera vez.', 'Pide comentarios concretos a tu entrenador. Saber qué puedes practicar mañana es más útil que quedarte pensando en si jugaste «bien» o «mal».'] },
  { title: 'Frustración', icon: '≈', intro: 'Date tiempo para procesar un error y volver a intentarlo.', details: ['Si fallas, enfócate primero en retomar tu posición o en apoyar a un compañero. Después del partido, cuando estés más tranquilo, date un momento para revisar qué pasó.', 'Si te quedas dándole vueltas a la misma jugada, cuéntaselo a alguien de confianza y escoge un detalle que quieras practicar en el próximo entrenamiento.'] },
  { title: 'Miedo al fracaso', icon: '◇', intro: 'Prepárate para una prueba con metas que estén en tus manos.', details: ['Escribe qué quieres mostrar en la prueba y qué puedes hacer para prepararte. Por ejemplo, llegar a tiempo, preguntar si una instrucción es confusa o comunicarte con el equipo.', 'Piensa con quién conversarías después, cualquiera sea el resultado. Tener ese apoyo previsto puede hacer más fácil hablar de cómo te fue.'] },
  { title: 'Apoyo familiar', icon: '♡', intro: 'Abre una conversación antes de hablar del marcador.', details: ['Familias: cuando termine el partido, empiecen por «¿cómo te sentiste hoy?». Dejen que el joven termine de contar lo que pasó antes de pasar a los consejos.', 'Pregúntenle qué necesita en ese momento: que lo escuchen, hablar de una jugada o tener un tiempo para descansar.'] }
];

const topicDialog = one('#topic-dialog');
function renderTopics(selector, topics, reference) {
  const container = one(selector);
  for (const topic of topics) {
    const article = document.createElement('article');
    article.className = 'topic-card';
    const icon = document.createElement('span');
    icon.className = 'topic-symbol';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = topic.icon;
    const title = document.createElement('h3');
    title.textContent = topic.title;
    const intro = document.createElement('p');
    intro.textContent = topic.intro;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'text-button';
    button.textContent = 'Leer guía';
    button.setAttribute('aria-label', 'Leer guía sobre ' + topic.title.toLowerCase());
    button.addEventListener('click', () => {
      one('#topic-dialog-title').textContent = topic.title;
      const paragraphs = topic.details.map((detail) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = detail;
        return paragraph;
      });
      const source = document.createElement('p');
      const link = document.createElement('a');
      link.className = 'text-button';
      link.href = reference.url;
      link.textContent = reference.title;
      source.append(link);
      one('#topic-dialog-copy').replaceChildren(...paragraphs, source);
      topicDialog.showModal();
    });
    article.append(icon, title, intro, button);
    container.append(article);
  }
}

if (topicDialog) {
  renderTopics('#physical-topics', physical, {
    url: 'https://www.healthychildren.org/English/health-issues/injuries-emergencies/sports-injuries/Pages/Preventing-Overuse-Injuries.aspx',
    title: 'Más sobre deporte juvenil en HealthyChildren.org'
  });
  renderTopics('#mental-topics', mental, {
    url: 'https://www.unicef.org/parenting/mental-health/how-to-talk-to-kids-mental-health',
    title: 'Más sobre salud mental en UNICEF'
  });
}

const stories = [
  {
    title: 'John Tierradentro',
    bio: 'John Tierradentro (Cali, Colombia, 15 de agosto de 1973) es un exfutbolista colombiano que jugaba como defensa y estuvo en clubes de Colombia, Perú y Bolivia.',
    copy: 'En su testimonio, nos cuenta su trayectoria y comparte su visión sobre el fútbol juvenil.',
    image: 'john-tierradentro',
    alt: 'John Tierradentro con la camiseta de entrenamiento del América de Cali',
    width: 447,
    height: 447
  },
  {
    title: 'Carlos Asprilla',
    bio: 'Carlos Asprilla es un exfutbolista colombiano que jugó como defensa central. Nacido en Zarzal, Valle del Cauca, debutó en América de Cali y también tuvo pasos por la selección de Colombia.',
    copy: 'En su testimonio, comparte su trayectoria y su visión sobre la salud mental y el bienestar físico de los jóvenes talentos del fútbol colombiano.',
    image: 'carlos-asprilla',
    alt: 'Carlos Asprilla con gorra y chaqueta de Caña F. C. en una cancha',
    width: 959,
    height: 1280
  },
  {
    title: 'Juan Diego Peña',
    copy: 'Juan Diego Peña, joven futbolista colombiano, nos cuenta su experiencia en el fútbol formativo y cómo viajó al exterior para cumplir su sueño de ser un gran futbolista.',
    image: 'juan-diego-pena',
    alt: 'Juan Diego Peña patea el balón durante un partido',
    width: 1200,
    height: 800
  }
];

if (one('#story-title')) {
  const image = one('#story-image');
  const storyAssets = new URL('testimonios/', document.currentScript.src);
  const bio = one('#story-bio');
  let currentStory = 0;
  function changeStory(direction) {
    currentStory = (currentStory + direction + stories.length) % stories.length;
    const story = stories[currentStory];
    one('#story-title').textContent = story.title;
    bio.textContent = story.bio ?? '';
    bio.hidden = !story.bio;
    one('#story-copy').textContent = story.copy;
    image.alt = story.alt;
    image.width = story.width;
    image.height = story.height;
    image.src = new URL(story.image + '.webp', storyAssets).href;
    one('#story-count').textContent = (currentStory + 1) + ' / ' + stories.length;
  }
  one('#previous-story').addEventListener('click', () => changeStory(-1));
  one('#next-story').addEventListener('click', () => changeStory(1));
}

const galleryStage = one('#gallery-stage');
if (galleryStage) {
  const image = one('#gallery-image');
  const position = one('#gallery-position');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const photos = [
    image,
    ...many('[data-gallery-photo]').map((template) => template.content.firstElementChild)
  ].map((photo) => ({
    src: photo.getAttribute('src'),
    alt: photo.alt,
    width: photo.getAttribute('width'),
    height: photo.getAttribute('height')
  }));
  let index = 0;
  let gesture;
  let transition;

  function showPhoto(direction) {
    index = (index + direction + photos.length) % photos.length;
    const photo = photos[index];
    image.alt = photo.alt;
    image.setAttribute('width', photo.width);
    image.setAttribute('height', photo.height);
    image.loading = 'eager';
    image.src = photo.src;
    position.textContent = 'Foto ' + (index + 1) + ' de ' + photos.length;

    transition?.cancel();
    if (!reducedMotion.matches) {
      transition = image.animate([
        { opacity: .6, transform: 'translateX(' + (direction * 20) + 'px)' },
        { opacity: 1, transform: 'translateX(0)' }
      ], { duration: 240, easing: 'ease-out' });
    }
  }

  one('#gallery-controls').hidden = false;
  one('#previous-photo').addEventListener('click', () => showPhoto(-1));
  one('#next-photo').addEventListener('click', () => showPhoto(1));
  galleryStage.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(event.key === 'ArrowRight' ? 1 : -1);
  });

  galleryStage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    galleryStage.setPointerCapture(event.pointerId);
  });

  galleryStage.addEventListener('pointerup', (event) => {
    if (gesture?.id !== event.pointerId) return;
    const horizontal = event.clientX - gesture.x;
    const vertical = event.clientY - gesture.y;
    gesture = undefined;
    if (Math.abs(horizontal) >= 40 && Math.abs(horizontal) > Math.abs(vertical) * 1.25) {
      showPhoto(horizontal < 0 ? 1 : -1);
    }
  });

  galleryStage.addEventListener('lostpointercapture', (event) => {
    if (gesture?.id === event.pointerId) gesture = undefined;
  });
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('slide-in');
      observer.unobserve(entry.target);
    }
  }, { threshold: .16 });
  many('.section-head, .about-values, .podcast-feature, .story-card, .gallery').forEach((element) => observer.observe(element));
}
