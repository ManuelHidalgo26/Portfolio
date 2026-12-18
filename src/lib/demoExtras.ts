// ─────────────────────────────────────────────────────────────
//  CONTENIDO EXTRA DE LAS DEMOS — todo de muestra (ficticio)
//  Lo que hace que cada demo parezca la web real del rubro:
//  conversación de WhatsApp, números, reseñas, galería y preguntas.
// ─────────────────────────────────────────────────────────────

export type DemoExtra = {
  /** Ciudad para el mapa de ejemplo. */
  city: string;
  /** Conversación de ejemplo: "c" = cliente, "n" = negocio. */
  chat: { from: "c" | "n"; text: string }[];
  stats: { n: string; label: string }[];
  /** Puntaje y cantidad de reseñas de ejemplo. */
  rating: string;
  reviewCount: number;
  reviews: { name: string; when: string; text: string }[];
  /** Pies de las fotos 1 a 4 de public/demos/{slug}/ (la 0 es la del encabezado). */
  gallery: string[];
  faqs: { q: string; a: string }[];
};

export const demoExtras: Record<string, DemoExtra> = {
  barberia: {
    city: "Córdoba, Argentina",
    chat: [
      { from: "c", text: "Hola! ¿Tenés turno hoy para corte y barba?" },
      { from: "n", text: "¡Hola! Sí, a las 17:30 o 19:00. ¿Cuál te queda mejor?" },
      { from: "c", text: "17:30 perfecto 🙌" },
      { from: "n", text: "Listo, te espero. Te mando la ubicación 📍" },
    ],
    stats: [
      { n: "+3.500", label: "cortes por año" },
      { n: "8 años", label: "en el barrio" },
      { n: "15 min", label: "de espera máxima" },
    ],
    rating: "4,9",
    reviewCount: 212,
    reviews: [
      { name: "Martín G.", when: "hace 2 semanas", text: "El mejor fade que me hicieron. Reservé por WhatsApp y me atendieron a horario." },
      { name: "Lucas P.", when: "hace 1 mes", text: "Muy buena onda, el lugar impecable y el precio justo. Ya voy hace un año." },
      { name: "Diego R.", when: "hace 3 meses", text: "Llevé a mi hijo y quedó encantado. Súper recomendable." },
    ],
    gallery: ["Perfilado con navaja", "Nuestras herramientas", "El local", "Atención personalizada"],
    faqs: [
      { q: "¿Atienden sin turno?", a: "Sí, pero con turno no esperás. Reservá por WhatsApp en un minuto." },
      { q: "¿Cómo se paga?", a: "Efectivo, transferencia, QR y tarjeta de débito o crédito." },
      { q: "¿Hacen cortes para chicos?", a: "Sí, cortes infantiles todos los días." },
    ],
  },
  cerrajeria: {
    city: "Rosario, Santa Fe, Argentina",
    chat: [
      { from: "c", text: "Hola, me quedé afuera de casa, ¿pueden venir?" },
      { from: "n", text: "Hola! Sí, pasame la dirección y en 25 minutos estamos." },
      { from: "c", text: "Barrio Echesortu, calle Mendoza 4500" },
      { from: "n", text: "Salimos ya 🚐 Te aviso cuando llegamos." },
    ],
    stats: [
      { n: "30 min", label: "tiempo de llegada" },
      { n: "24/7", label: "los 365 días" },
      { n: "+12 años", label: "de experiencia" },
    ],
    rating: "4,8",
    reviewCount: 168,
    reviews: [
      { name: "Carolina M.", when: "hace 1 semana", text: "Me quedé afuera a las 2 de la mañana y en 20 minutos estaban. Precio acordado antes de empezar." },
      { name: "Javier T.", when: "hace 1 mes", text: "Cambiaron la combinación del local rápido y prolijo. Muy serios." },
      { name: "Sofía L.", when: "hace 2 meses", text: "Me hicieron la llave del auto en el día. Re recomendables." },
    ],
    gallery: ["Copias de llaves", "Cajas y combinaciones", "Llaves de auto", "Candados y seguridad"],
    faqs: [
      { q: "¿Cuánto tardan en llegar?", a: "Entre 20 y 40 minutos según la zona. Te avisamos al salir." },
      { q: "¿Rompen la puerta para abrir?", a: "No. Usamos técnicas de apertura sin daños en la gran mayoría de los casos." },
      { q: "¿El precio de la urgencia es fijo?", a: "Te pasamos el precio antes de empezar, sin sorpresas." },
    ],
  },
  veterinaria: {
    city: "Mar del Plata, Buenos Aires, Argentina",
    chat: [
      { from: "c", text: "Hola! Mi perro tiene que vacunarse, ¿tienen turno esta semana?" },
      { from: "n", text: "¡Hola! Sí, jueves 10:30 o viernes 18:00. ¿Cómo se llama?" },
      { from: "c", text: "Toto 🐶 El jueves está bien" },
      { from: "n", text: "Agendado. Te recordamos un día antes por acá 😊" },
    ],
    stats: [
      { n: "+4.000", label: "mascotas atendidas" },
      { n: "3", label: "veterinarios" },
      { n: "Guardia", label: "para urgencias" },
    ],
    rating: "4,9",
    reviewCount: 187,
    reviews: [
      { name: "Paula S.", when: "hace 5 días", text: "Atendieron a mi gata con muchísimo cariño. Te explican todo con paciencia." },
      { name: "Andrés B.", when: "hace 3 semanas", text: "Saqué turno por WhatsApp y me recordaron la vacuna. Un lujo." },
      { name: "Romina F.", when: "hace 2 meses", text: "Tuvimos una urgencia un domingo y nos atendieron enseguida." },
    ],
    gallery: ["Vacunación", "Control clínico", "Atención de gatos", "Consultorio"],
    faqs: [
      { q: "¿Atienden urgencias?", a: "Sí, tenemos guardia. Escribinos o llamanos y te indicamos qué hacer." },
      { q: "¿Venden alimento?", a: "Sí, tenemos pet shop con alimentos balanceados y accesorios." },
      { q: "¿Hacen visitas a domicilio?", a: "Sí, con turno previo dentro de la zona." },
    ],
  },
  estetica: {
    city: "Mendoza, Argentina",
    chat: [
      { from: "c", text: "Hola! Quería info de depilación láser en piernas" },
      { from: "n", text: "¡Hola! Pierna entera $ 28.000 por sesión, o pack de 6 con 20 % off ✨" },
      { from: "c", text: "Genial, ¿tenés turno el sábado?" },
      { from: "n", text: "Sí, 11:00 o 15:30. ¿Te reservo?" },
    ],
    stats: [
      { n: "+2.000", label: "clientas felices" },
      { n: "6", label: "profesionales" },
      { n: "3 cuotas", label: "sin interés" },
    ],
    rating: "5,0",
    reviewCount: 143,
    reviews: [
      { name: "Valentina R.", when: "hace 1 semana", text: "Las uñas me duran perfectas tres semanas. El lugar es hermoso." },
      { name: "Camila D.", when: "hace 1 mes", text: "Hice el pack de láser y los resultados son increíbles. Muy profesionales." },
      { name: "Julieta N.", when: "hace 2 meses", text: "Regalé una giftcard a mi mamá y quedó fascinada." },
    ],
    gallery: ["Manicura", "Más de 100 colores", "Nuestro estudio", "Extensión de pestañas"],
    faqs: [
      { q: "¿El láser duele?", a: "Se siente un leve calor. Usamos equipos con frío para que sea cómodo." },
      { q: "¿Tienen giftcards?", a: "Sí, de cualquier servicio o monto. Te la mandamos por WhatsApp." },
      { q: "¿Qué pasa si no puedo ir a mi turno?", a: "Avisanos con 24 h y lo reprogramamos sin costo." },
    ],
  },
  eventos: {
    city: "La Plata, Buenos Aires, Argentina",
    chat: [
      { from: "c", text: "Hola! ¿Tienen libre el sábado 14 de marzo para un cumple de 15?" },
      { from: "n", text: "¡Hola! Sí, esa fecha está libre 🎉 ¿Para cuántos invitados?" },
      { from: "c", text: "Unos 150" },
      { from: "n", text: "Perfecto. Te paso los paquetes y coordinamos una visita al salón." },
    ],
    stats: [
      { n: "200", label: "invitados máximo" },
      { n: "+900", label: "eventos realizados" },
      { n: "Todo", label: "incluido" },
    ],
    rating: "4,8",
    reviewCount: 96,
    reviews: [
      { name: "Gabriela V.", when: "hace 2 semanas", text: "Festejamos los 15 de mi hija y fue perfecto. Se ocuparon de todo." },
      { name: "Hernán C.", when: "hace 2 meses", text: "Hicimos la fiesta de fin de año de la empresa. Excelente catering y atención." },
      { name: "Natalia O.", when: "hace 4 meses", text: "El parque y la pileta son un sueño para los cumples infantiles." },
    ],
    gallery: ["Ambientación", "Brindis y celebraciones", "Mesas para banquete", "Decoración floral"],
    faqs: [
      { q: "¿Cómo reservo una fecha?", a: "Consultá disponibilidad por WhatsApp. Se reserva con una seña." },
      { q: "¿Puedo traer mi propio catering?", a: "Sí, con un paquete de solo salón. Consultanos las opciones." },
      { q: "¿Se puede visitar el salón?", a: "Sí, coordinamos una visita sin compromiso." },
    ],
  },
  taller: {
    city: "Córdoba, Argentina",
    chat: [
      { from: "c", text: "Hola, el auto me hace ruido al frenar. ¿Lo pueden revisar?" },
      { from: "n", text: "Hola! Sí, traelo mañana 8:30 y te pasamos presupuesto sin cargo 🔧" },
      { from: "c", text: "Dale, ¿cuánto tarda?" },
      { from: "n", text: "Si son pastillas, lo tenés listo en el día." },
    ],
    stats: [
      { n: "+20 años", label: "de oficio" },
      { n: "6 meses", label: "de garantía" },
      { n: "En el día", label: "trabajos simples" },
    ],
    rating: "4,8",
    reviewCount: 154,
    reviews: [
      { name: "Ricardo A.", when: "hace 1 semana", text: "Gente honesta: me dijeron que no hacía falta cambiar el embrague. Volvería siempre." },
      { name: "Florencia E.", when: "hace 1 mes", text: "Hicieron el service y me mandaron fotos del trabajo por WhatsApp." },
      { name: "Pablo Z.", when: "hace 3 meses", text: "Presupuesto claro y el auto listo cuando dijeron." },
    ],
    gallery: ["Mecánica general", "Neumáticos y frenos", "Reparaciones de motor", "Cambio de aceite"],
    faqs: [
      { q: "¿El presupuesto tiene costo?", a: "No, el presupuesto es sin cargo." },
      { q: "¿Trabajan con todas las marcas?", a: "Sí, autos nacionales e importados, nafta y diésel." },
      { q: "¿Dan garantía?", a: "Sí, garantía escrita de 6 meses en mano de obra." },
    ],
  },
  fletes: {
    city: "Buenos Aires, Argentina",
    chat: [
      { from: "c", text: "Hola! Necesito mudar un 2 ambientes de Caballito a Flores" },
      { from: "n", text: "¡Hola! ¿Qué día y tenés ascensor en los dos lados?" },
      { from: "c", text: "Sábado a la mañana, sí en los dos" },
      { from: "n", text: "Con 2 peones son $ 180.000 todo incluido. ¿Te lo reservo? 🚚" },
    ],
    stats: [
      { n: "+5.000", label: "viajes hechos" },
      { n: "Seguro", label: "de carga incluido" },
      { n: "Mismo día", label: "fletes chicos" },
    ],
    rating: "4,9",
    reviewCount: 231,
    reviews: [
      { name: "Mariana K.", when: "hace 4 días", text: "Puntuales, cuidadosos y rapidísimos. No se rayó ni un mueble." },
      { name: "Sebastián Q.", when: "hace 3 semanas", text: "Me cotizaron por WhatsApp en 5 minutos y el precio fue el acordado." },
      { name: "Lorena H.", when: "hace 2 meses", text: "Me llevaron la mudanza a Córdoba sin problemas. Súper recomendables." },
    ],
    gallery: ["Nuestro camión", "Embalaje cuidado", "Cajas y materiales", "Carga y descarga"],
    faqs: [
      { q: "¿Cómo me cotizan?", a: "Mandanos por WhatsApp qué llevás, desde dónde y hasta dónde, y te cotizamos al toque." },
      { q: "¿Desarman muebles?", a: "Sí, desarmamos y armamos camas, placares y mesas." },
      { q: "¿Hacen viajes al interior?", a: "Sí, a todo el país con reserva previa." },
    ],
  },
  kinesiologia: {
    city: "Neuquén, Argentina",
    chat: [
      { from: "c", text: "Hola! Tengo orden por 10 sesiones de rodilla, ¿atienden OSDE?" },
      { from: "n", text: "¡Hola! Sí, atendemos OSDE. ¿Preferís mañana o tarde?" },
      { from: "c", text: "Tarde, después de las 18" },
      { from: "n", text: "Te dejo lunes, miércoles y viernes 18:30. ¡Arrancamos el lunes! 💪" },
    ],
    stats: [
      { n: "+15", label: "obras sociales" },
      { n: "7 a 21 h", label: "horario corrido" },
      { n: "1 a 1", label: "atención personalizada" },
    ],
    rating: "4,9",
    reviewCount: 118,
    reviews: [
      { name: "Ignacio M.", when: "hace 1 semana", text: "Después de la operación de rodilla volví a correr. Un equipo de primera." },
      { name: "Silvia P.", when: "hace 1 mes", text: "Me atendieron por la obra social sin vueltas y con turnos que me quedan cómodos." },
      { name: "Tomás J.", when: "hace 2 meses", text: "Excelente rehabilitación deportiva, muy atentos a cada detalle." },
    ],
    gallery: ["Terapia de hombro", "Ejercicios guiados", "Terapia manual", "Rehabilitación"],
    faqs: [
      { q: "¿Qué obras sociales atienden?", a: "OSDE, Swiss Medical, Galeno, IOSFA y más. Consultanos la tuya." },
      { q: "¿Necesito orden médica?", a: "Para obra social sí. Como particular podés venir sin orden." },
      { q: "¿Cuánto dura cada sesión?", a: "Entre 45 minutos y 1 hora, siempre con un kinesiólogo." },
    ],
  },
};
