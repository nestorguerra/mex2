// --- DATA ---
const agendaData = [
  {
    day: "Mié 6 Ago",
    title: "Llegada a Santa Fe",
    tasks: [
      { description: "Aterrizaje en AICM (Iberia, 17:00)", checked: true },
      { description: "Traslado y check-in en hotel NH Collection Santa Fe", checked: true },
      { description: "Cena en restaurante 'Prosecco' (Santa Fe)", checked: true }
    ]
  },
  {
    day: "Jue 7 Ago",
    title: "Antropología y Despedidas",
    tasks: [
      { description: "Comprar tarjeta SIM", checked: true },
      { description: "Desayuno en 'The Urbanist'", checked: true },
      { description: "Visita al Museo Nacional de Antropología", checked: true },
      { description: "Néstor: Traslado al aeropuerto para vuelo a Chihuahua (13:30)", checked: true },
      { description: "Guille: Quedada con amigos", checked: true }
    ]
  },
  {
    day: "Vie 8 Ago",
    title: "Día Libre / Taller Néstor",
    tasks: [
      { description: "Néstor: Taller de IA en Chihuahua", checked: false },
      { description: "Guille: Día libre con amigos", checked: false }
    ]
  },
  {
    day: "Sáb 9 Ago",
    title: "Coyoacán y Lucha Libre",
    tasks: [
      { description: "Visita al Museo Frida Kahlo (Casa Azul - ¡RESERVAR!)", checked: false },
      { description: "Paseo por el centro de Coyoacán (Jardín Hidalgo)", checked: false },
      { description: "Almuerzo de tostadas en el Mercado de Coyoacán", checked: false },
      { description: "Tarde de paseo y artesanías por Coyoacán", checked: false },
      { description: "Noche de Lucha Libre en Arena México (comprar boletos)", checked: false }
    ]
  },
  {
    day: "Dom 10 Ago",
    title: "Corazón Histórico y Encuentro",
    tasks: [
      { description: "Visita al Zócalo y Catedral Metropolitana", checked: false },
      { description: "Visita al Palacio Nacional (murales de Diego Rivera)", checked: false },
      { description: "Visita a la zona arqueológica del Templo Mayor", checked: false },
      { description: "Almuerzo en el Centro (Mercado de San Juan)", checked: false },
      { description: "Paseo por calle Madero y visita a Bellas Artes", checked: false },
      { description: "Encuentro con Itzel (18:00)", checked: false }
    ]
  },
  {
    day: "Lun 11 Ago",
    title: "Teotihuacán y Noche en el Centro",
    tasks: [
      { description: "Excursión a Teotihuacán por la mañana", checked: false },
      { description: "Almuerzo en restaurante 'La Gruta' (Reserva 14:45)", checked: false },
      { description: "Regreso a CDMX y descanso por la tarde", checked: false },
      { description: "Paseo nocturno por la Alameda Central", checked: false },
      { description: "Ver el Palacio de Bellas Artes iluminado", checked: false },
      { description: "Cena por la zona (Centro/Roma)", checked: false }
    ]
  },
  {
    day: "Mar 12 Ago",
    title: "Últimas Compras y Despedida",
    tasks: [
      { description: "Opción A: Museo Tamayo / Opción B: Mercado de La Ciudadela", checked: false },
      { description: "Almuerzo de despedida", checked: false },
      { description: "Traslado al aeropuerto (Vuelo 19:00, Terminal 1)", checked: false }
    ]
  }
];

const recomendacionesData = [
  { icon: "wifi", text: "Compra una SIM/eSIM al llegar para tener conexión inmediata." },
  { icon: "credit-card", text: "Adquiere la Tarjeta de Movilidad Integrada (MI) para usar el transporte público fácilmente." },
  { icon: "car", text: "Usa apps como Uber o Didi; son más seguras que los taxis de la calle." },
  { icon: "coins", text: "La propina habitual en restaurantes es del 10-15%. Ten efectivo (MXN)." },
  { icon: "ticket", text: "Reserva online las entradas a museos (Antropología, Chapultepec) para evitar filas." },
  { icon: "alert-triangle", text: "¡IMPRESCINDIBLE! Compra los boletos para la Casa Azul de Frida Kahlo con semanas de antelación." },
  { icon: "shopping-cart", text: "Para comer en la calle, elige puestos con mucha gente y donde veas que cocinan al momento." },
  { icon: "footprints", text: "Usa calzado muy cómodo. Caminarás bastante." },
  { icon: "sun", text: "Lleva sombrero, protector solar y agua, sobre todo para la excursión a Teotihuacán." },
  { icon: "message-circle", text: "Aprende frases locales como 'buen provecho' o '¿mande?'. La gente es muy amable." },
  { icon: "eye", text: "Como en toda gran ciudad, vigila tus pertenencias y evita calles solitarias de noche." },
  { icon: "martini", text: "Explora un 'rooftop bar' en la Roma o Condesa para disfrutar de las vistas." },
  { icon: "mask", text: "No te pierdas el espectáculo de la Lucha Libre. Es una experiencia cultural única y muy divertida." },
  { icon: "utensils-crossed", text: "Prueba los tacos al pastor en una taquería de tradición. Son el sabor de la ciudad." },
  { icon: "bike", text: "Los domingos por la mañana, Paseo de la Reforma se cierra a los coches. Es ideal para un paseo en bici." },
  { icon: "cloud-rain", text: "Agosto es temporada de lluvias. Ten un plan B con museos o cafés por si llueve por la tarde." }
];

const direccionesData = [
  { name: "Aeropuerto Intl. CDMX (AICM)", address: "Av. Capitán Carlos León S/N, Peñón de los Baños, Venustiano Carranza, 15620 Ciudad de México, CDMX" },
  { name: "Hotel NH Collection Santa Fe", address: "Juan Salvador Agraz 44, Santa Fe, Contadero, Cuajimalpa de Morelos, 05348 Ciudad de México, CDMX" },
  { name: "Restaurante Prosecco (Santa Fe)", address: "Vasco de Quiroga 3800, Lomas de Santa Fe, Contadero, Cuajimalpa de Morelos, 05348 Ciudad de México, CDMX" },
  { name: "The Urbanist", address: "Av. Vasco de Quiroga 3800, Lomas de Santa Fe, Contadero, Cuajimalpa de Morelos, 05348 Ciudad de México, CDMX" },
  { name: "Museo Nacional de Antropología", address: "Av. Paseo de la Reforma s/n, Polanco, Bosque de Chapultepec I Secc, Miguel Hidalgo, 11560 Ciudad de México, CDMX" },
  { name: "Museo Frida Kahlo (Casa Azul)", address: "Londres 247, Del Carmen, Coyoacán, 04100 Ciudad de México, CDMX" },
  { name: "Zona Arqueológica de Teotihuacán", address: "55825 San Juan Teotihuacán, State of Mexico" },
  { name: "Restaurante La Gruta", address: "Circuito Arqueologico, Av. del Puente S/N, 55820 San Francisco Mazapa, Méx." },
  { name: "Arena México", address: "Dr. Lavista 189, Doctores, Cuauhtémoc, 06720 Ciudad de México, CDMX" },
  { name: "Zócalo (Plaza de la Constitución)", address: "Plaza de la Constitución S/N, Centro Histórico, Cuauhtémoc, 06010 Ciudad de México, CDMX" },
  { name: "Templo Mayor", address: "Seminario 8, Centro Histórico, Cuauhtémoc, 06060 Ciudad de México, CDMX" },
  { name: "Mercado de San Juan", address: "Ernesto Pugibet 21, Centro Histórico, Cuauhtémoc, 06000 Ciudad de México, CDMX" },
  { name: "Palacio de Bellas Artes", address: "Av. Juárez S/N, Centro Histórico, Cuauhtémoc, 06050 Ciudad de México, CDMX" },
  { name: "Mercado de La Ciudadela", address: "Balderas S/N, Colonia Centro, Centro, Cuauhtémoc, 06040 Ciudad de México, CDMX" }
];

// --- DOM Elements ---
const pages = document.querySelectorAll('[id^="page-"]');
const navButtons = document.querySelectorAll('.nav-btn');
const agendaList = document.getElementById('agenda-list');
const recomendacionesList = document.getElementById('recomendaciones-list');
const direccionesList = document.getElementById('direcciones-list');
const bgUploader = document.getElementById('bg-uploader');
const homeScreen = document.getElementById('home-screen');

// --- Functions ---
function navigateTo(pageId) {
  pages.forEach(page => {
    page.classList.toggle('hidden', page.id !== `page-${pageId}`);
  });
  navButtons.forEach(btn => {
    btn.classList.toggle('text-blue-600', btn.dataset.page === pageId);
    btn.classList.toggle('text-gray-500', btn.dataset.page !== pageId);
  });
}

function renderAgenda() {
  agendaList.innerHTML = '';
  agendaData.forEach((dayGroup, dayIndex) => {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'bg-gray-50 border border-gray-200 rounded-lg p-3';

    const dayHeader = document.createElement('h2');
    dayHeader.className = 'text-lg font-bold text-gray-800 mb-2';
    dayHeader.innerHTML = `<span class="text-blue-600">${dayGroup.day}:</span> ${dayGroup.title}`;
    dayDiv.appendChild(dayHeader);

    const tasksContainer = document.createElement('div');
    tasksContainer.className = 'space-y-2';
    dayGroup.tasks.forEach((task, taskIndex) => {
      const taskDiv = document.createElement('div');
      taskDiv.className = 'flex items-center';
      const isChecked = task.checked;

      taskDiv.innerHTML = `
        <input type="checkbox" id="task-${dayIndex}-${taskIndex}" class="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" ${isChecked ? 'checked' : ''}>
        <label for="task-${dayIndex}-${taskIndex}" class="ml-3 text-gray-700 ${isChecked ? 'line-through text-gray-400' : ''}">${task.description}</label>
      `;

      const checkbox = taskDiv.querySelector('input');
      checkbox.addEventListener('change', () => {
        agendaData[dayIndex].tasks[taskIndex].checked = checkbox.checked;
        const label = checkbox.nextElementSibling;
        if (checkbox.checked) {
          label.classList.add('line-through', 'text-gray-400');
        } else {
          label.classList.remove('line-through', 'text-gray-400');
        }
      });

      tasksContainer.appendChild(taskDiv);
    });

    dayDiv.appendChild(tasksContainer);
    agendaList.appendChild(dayDiv);
  });
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function renderRecomendaciones() {
  recomendacionesList.innerHTML = '';
  recomendacionesData.forEach(item => {
    const li = document.createElement('li');
    li.className = 'flex items-start p-3 bg-blue-50 rounded-lg';
    li.innerHTML = `
      <i data-lucide="${item.icon}" class="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0"></i>
      <span class="ml-3 text-gray-700">${item.text}</span>
    `;
    recomendacionesList.appendChild(li);
  });
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function renderDirecciones() {
  direccionesList.innerHTML = '';
  direccionesData.forEach(item => {
    const encodedAddress = encodeURIComponent(item.address);
    const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    const div = document.createElement('div');
    div.className = 'p-3 bg-gray-50 rounded-lg border border-gray-200';
    div.innerHTML = `
      <h3 class="font-semibold text-gray-800">${item.name}</h3>
      <p class="text-sm text-gray-500 mb-2">${item.address}</p>
      <a href="${mapLink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
        Abrir en Google Maps
        <i data-lucide="arrow-up-right" class="h-4 w-4 ml-1"></i>
      </a>
    `;
    direccionesList.appendChild(div);
  });
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      homeScreen.style.backgroundImage = `url('${e.target.result}')`;
    };
    reader.readAsDataURL(file);
  }
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
  // Render UI
  renderAgenda();
  renderRecomendaciones();
  renderDirecciones();
  navigateTo('home'); // Start on the home page

  // Navigation
  document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', () => navigateTo(button.dataset.page));
  });

  // Image uploader
  const bgUploader = document.getElementById('bg-uploader');
  if (bgUploader) {
    bgUploader.addEventListener('change', handleImageUpload);
  }
});

// Utility to navigate (kept outside so it's accessible to listeners)
function navigateTo(pageId) {
  document.querySelectorAll('[id^="page-"]').forEach(page => {
    page.classList.toggle('hidden', page.id !== `page-${pageId}`);
  });
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('text-blue-600', btn.dataset.page === pageId);
    btn.classList.toggle('text-gray-500', btn.dataset.page !== pageId);
  });
}
