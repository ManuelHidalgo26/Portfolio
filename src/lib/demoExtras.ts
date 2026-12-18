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
  odontologia: {
    city: "Mendoza, Argentina",
    chat: [
      { from: "c", text: "Hola! Quería turno para una limpieza, tengo OSDE" },
      { from: "n", text: "¡Hola! Sí, trabajamos con OSDE. Tenemos jueves 10:30 o viernes 18:00" },
      { from: "c", text: "Jueves 10:30 😊" },
      { from: "n", text: "Agendado ✅ Te mandamos un recordatorio el día antes" },
    ],
    stats: [
      { n: "+5.000", label: "pacientes atendidos" },
      { n: "12 años", label: "de trayectoria" },
      { n: "24 h", label: "para urgencias" },
    ],
    rating: "4,9",
    reviewCount: 264,
    reviews: [
      { name: "Carolina M.", when: "hace 1 semana", text: "Le tenía terror al dentista y me trataron con una paciencia increíble. Cero dolor." },
      { name: "Javier T.", when: "hace 1 mes", text: "Me hice un implante y el presupuesto fue exactamente lo que me dijeron. Muy profesionales." },
      { name: "Sofía L.", when: "hace 2 meses", text: "Pedí turno por WhatsApp un lunes y el martes ya estaba atendida." },
    ],
    gallery: ["Control y limpieza", "Sonrisas que cuidamos", "Implantes", "Consultorio equipado"],
    faqs: [
      { q: "¿Trabajan con obras sociales?", a: "Sí, con OSDE, Swiss Medical, Galeno y muchas más. Consultanos por la tuya." },
      { q: "¿Atienden urgencias?", a: "Sí, guardamos turnos todos los días para dolor o urgencias." },
      { q: "¿Se puede pagar en cuotas?", a: "Sí, hasta 6 cuotas sin interés con tarjeta en tratamientos largos." },
    ],
  },
  gimnasio: {
    city: "Lomas de Zamora, Buenos Aires, Argentina",
    chat: [
      { from: "c", text: "Hola! ¿Puedo ir a probar antes de pagar?" },
      { from: "n", text: "¡Obvio! Tu primera clase es gratis 💪 ¿Qué día te queda bien?" },
      { from: "c", text: "Mañana a la tarde" },
      { from: "n", text: "Te anotamos 18:30 en funcional. Traé toalla y agua 🙌" },
    ],
    stats: [
      { n: "+600", label: "socios activos" },
      { n: "40", label: "clases por semana" },
      { n: "1.200 m²", label: "de sala" },
    ],
    rating: "4,8",
    reviewCount: 318,
    reviews: [
      { name: "Agustín F.", when: "hace 3 días", text: "Máquinas nuevas y los profes siempre te corrigen. El mejor gimnasio de la zona." },
      { name: "Micaela R.", when: "hace 2 semanas", text: "Las clases de funcional son lo más. Buen ambiente y horarios para todos." },
      { name: "Tomás B.", when: "hace 1 mes", text: "Fui a la clase de prueba y me quedé. Precio justo para todo lo que tiene." },
    ],
    gallery: ["Clases grupales", "Zona de peso libre", "Sala de musculación", "Entrenamiento funcional"],
    faqs: [
      { q: "¿La primera clase es gratis?", a: "Sí, escribinos y te anotamos para probar sin compromiso." },
      { q: "¿Tienen matrícula?", a: "No cobramos matrícula. Pagás solo el plan que elijas." },
      { q: "¿Me arman una rutina?", a: "Sí, con cualquier plan un profe te arma la rutina y la ajusta cada mes." },
    ],
  },
  peluqueria: {
    city: "La Plata, Buenos Aires, Argentina",
    chat: [
      { from: "c", text: "Hola! ¿Tenés lugar el sábado para balayage?" },
      { from: "n", text: "¡Hola! Sí, a las 10:00. Lleva unas 3 horas ✨" },
      { from: "c", text: "Perfecto, ¿cuánto sale más o menos?" },
      { from: "n", text: "Desde $ 65.000 según el largo. Te reservo 💛" },
    ],
    stats: [
      { n: "+4.000", label: "clientas felices" },
      { n: "6", label: "estilistas" },
      { n: "10 años", label: "en la ciudad" },
    ],
    rating: "4,9",
    reviewCount: 287,
    reviews: [
      { name: "Valentina S.", when: "hace 5 días", text: "Me hicieron el balayage que quería hace años. Quedó natural y hermoso." },
      { name: "Paula G.", when: "hace 3 semanas", text: "Súper atentas, te ofrecen café y el lugar es divino. Ya reservé el próximo." },
      { name: "Romina D.", when: "hace 2 meses", text: "Me peinaron para un casamiento y duró toda la noche. 10 puntos." },
    ],
    gallery: ["Corte y color", "Lavado y tratamiento", "Brushing", "Nuestros productos"],
    faqs: [
      { q: "¿Cuánto tarda un color?", a: "Entre 1:30 y 3 horas según la técnica. Te lo decimos al reservar." },
      { q: "¿Hacen peinados para eventos?", a: "Sí, novias, 15 y fiestas. También vamos a domicilio." },
      { q: "¿Qué productos usan?", a: "Líneas profesionales libres de amoníaco para cuidar tu pelo." },
    ],
  },
  lavadero: {
    city: "Neuquén, Argentina",
    chat: [
      { from: "c", text: "Hola! ¿Tienen lugar hoy para un lavado completo? Es una SUV" },
      { from: "n", text: "¡Hola! Sí, a las 15:00 o 16:30. Sale $ 21.000" },
      { from: "c", text: "15:00 dale" },
      { from: "n", text: "Reservado 🚙 Tarda unos 50 minutos, te avisamos cuando está" },
    ],
    stats: [
      { n: "+9.000", label: "autos por año" },
      { n: "45 min", label: "lavado completo" },
      { n: "100 %", label: "a mano" },
    ],
    rating: "4,8",
    reviewCount: 196,
    reviews: [
      { name: "Gustavo A.", when: "hace 1 semana", text: "Dejaron el auto impecable, hasta los rincones de las puertas. Volveré seguro." },
      { name: "Mariana C.", when: "hace 3 semanas", text: "Reservé por WhatsApp y no hice nada de fila. Muy cómodo." },
      { name: "Hernán V.", when: "hace 2 meses", text: "Hicieron un pulido y el auto parece recién salido de la concesionaria." },
    ],
    gallery: ["Prelavado con espuma", "Llantas y cubiertas", "Interior a fondo", "Terminación"],
    faqs: [
      { q: "¿Tengo que reservar?", a: "No es obligatorio, pero con reserva no esperás. Se hace por WhatsApp." },
      { q: "¿Cuánto tarda?", a: "Un exterior 20 minutos, un completo 45 y un detailing medio día." },
      { q: "¿Lavan camionetas y motos?", a: "Sí, autos, SUV, pickups y motos. El precio cambia según el tamaño." },
    ],
  },
  pasteleria: {
    city: "Santa Fe, Argentina",
    chat: [
      { from: "c", text: "Hola! Quiero una torta para 20 para el sábado, temática unicornio 🦄" },
      { from: "n", text: "¡Hola! Sí, llegamos. ¿De qué sabor la querés?" },
      { from: "c", text: "Chocolate con dulce de leche" },
      { from: "n", text: "Anotada 🎂 Te mando el boceto hoy a la noche" },
    ],
    stats: [
      { n: "+2.500", label: "tortas entregadas" },
      { n: "48 h", label: "para tu pedido" },
      { n: "100 %", label: "casero" },
    ],
    rating: "5,0",
    reviewCount: 174,
    reviews: [
      { name: "Florencia P.", when: "hace 4 días", text: "La torta del cumple de mi hija era más linda que en la foto. ¡Y riquísima!" },
      { name: "Andrea M.", when: "hace 2 semanas", text: "Encargué la mesa dulce para el bautismo y no sobró nada. Todos preguntaron de dónde era." },
      { name: "Lucía B.", when: "hace 1 mes", text: "Las tartas de los domingos son un vicio. Atención súper amable." },
    ],
    gallery: ["Tortas por encargo", "Tartas y postres", "Croissants del día", "Hecho a mano"],
    faqs: [
      { q: "¿Con cuánto tiempo tengo que encargar?", a: "Con 48 h para tortas y una semana para mesas dulces." },
      { q: "¿Hacen envíos?", a: "Sí, a toda la ciudad. También podés retirar por el local." },
      { q: "¿Tienen opciones sin TACC?", a: "Sí, tortas y alfajores sin TACC elaborados aparte." },
    ],
  },
  gomeria: {
    city: "Bahía Blanca, Buenos Aires, Argentina",
    chat: [
      { from: "c", text: "Hola, pinché en la ruta 3 a la altura del km 690" },
      { from: "n", text: "Hola! Quedate tranquilo, en 20 minutos estamos ahí 🚨" },
      { from: "c", text: "Gracias! Es un Corolla gris" },
      { from: "n", text: "Perfecto, salimos ya. Prendé las balizas" },
    ],
    stats: [
      { n: "20 min", label: "promedio de llegada" },
      { n: "24/7", label: "auxilio en la calle" },
      { n: "+30", label: "años en la ruta" },
    ],
    rating: "4,8",
    reviewCount: 233,
    reviews: [
      { name: "Ramiro Q.", when: "hace 6 días", text: "Pinché a las 2 de la mañana y vinieron en 20 minutos. Unos genios." },
      { name: "Claudia N.", when: "hace 3 semanas", text: "Cambié las 4 cubiertas, buen precio y me las pusieron en el momento." },
      { name: "Oscar E.", when: "hace 2 meses", text: "Honestos: me arreglaron la cubierta en vez de venderme una nueva." },
    ],
    gallery: ["Reparación en el momento", "Llantas y cubiertas", "Stock de todas las medidas", "Para camiones también"],
    faqs: [
      { q: "¿Van a la ruta?", a: "Sí, auxilio las 24 horas en la ciudad y en las rutas cercanas." },
      { q: "¿Qué marcas de cubiertas tienen?", a: "Pirelli, Bridgestone, Firestone, Michelin y opciones económicas." },
      { q: "¿Hace falta turno para alinear?", a: "No, pero si escribís antes te damos horario y no esperás." },
    ],
  },
  optica: {
    city: "Paraná, Entre Ríos, Argentina",
    chat: [
      { from: "c", text: "Hola! Tengo una receta nueva, ¿la cubre IOSPER?" },
      { from: "n", text: "¡Hola! Sí, trabajamos con IOSPER. Mandanos foto de la receta 📄" },
      { from: "c", text: "Ahí va 📷" },
      { from: "n", text: "Listo, te cubre los cristales. Pasá a elegir el armazón 👓" },
    ],
    stats: [
      { n: "+800", label: "armazones en el local" },
      { n: "48 h", label: "para tus anteojos" },
      { n: "25 años", label: "cuidando tu vista" },
    ],
    rating: "4,8",
    reviewCount: 158,
    reviews: [
      { name: "Silvina R.", when: "hace 1 semana", text: "Me asesoraron muy bien con los multifocales. En 2 días los tenía." },
      { name: "Marcos H.", when: "hace 1 mes", text: "Muchísima variedad de armazones y buenos precios. Me cubrieron con la obra social." },
      { name: "Elena F.", when: "hace 2 meses", text: "Atención excelente, me ajustaron los anteojos gratis cuando se aflojaron." },
    ],
    gallery: ["Armazones de todas las marcas", "Diseño y estilo", "Anteojos de sol", "Asesoramiento personalizado"],
    faqs: [
      { q: "¿Trabajan con obras sociales?", a: "Sí, con la mayoría. Mandanos foto de la receta y te decimos qué cubre." },
      { q: "¿Cuánto tardan los anteojos?", a: "Los monofocales en 48 h y los multifocales entre 5 y 7 días." },
      { q: "¿Hacen control visual?", a: "Sí, con turno, para que sepas si necesitás cambiar tu graduación." },
    ],
  },
  tatuajes: {
    city: "San Juan, Argentina",
    chat: [
      { from: "c", text: "Hola! Quiero una golondrina fine line en el antebrazo" },
      { from: "n", text: "¡Hola! Me encanta. Mandame una referencia y el tamaño aprox ✍️" },
      { from: "c", text: "Unos 8 cm, te paso foto" },
      { from: "n", text: "Genial. Sale $ 55.000, con $ 15.000 de seña te reservo el turno 🖤" },
    ],
    stats: [
      { n: "+3.000", label: "tatuajes hechos" },
      { n: "3", label: "artistas residentes" },
      { n: "100 %", label: "material descartable" },
    ],
    rating: "5,0",
    reviewCount: 241,
    reviews: [
      { name: "Camila V.", when: "hace 4 días", text: "Era mi primer tatuaje y estaba nerviosa. Me hicieron sentir súper cómoda. Quedó perfecto." },
      { name: "Bruno S.", when: "hace 3 semanas", text: "El realismo de Lean es otro nivel. Ya voy por la tercera sesión." },
      { name: "Abril K.", when: "hace 2 meses", text: "Higiene impecable y el diseño lo armaron con mi idea. Lo amo." },
    ],
    gallery: ["Sesión en el estudio", "Blackwork", "Fine line", "Realismo"],
    faqs: [
      { q: "¿Cómo reservo?", a: "Mandanos tu idea por WhatsApp, te pasamos precio y con una seña te damos el turno." },
      { q: "¿Duele mucho?", a: "Depende de la zona. Te aconsejamos y vamos a tu ritmo." },
      { q: "¿Tatúan a menores?", a: "Solo desde los 16 con autorización y presencia de madre, padre o tutor." },
    ],
  },
  vivero: {
    city: "Corrientes, Argentina",
    chat: [
      { from: "c", text: "Hola! ¿Tienen monstera? Y si hacen envíos 🌿" },
      { from: "n", text: "¡Hola! Sí, tenemos de 40 cm a $ 18.000 y envío en el día" },
      { from: "c", text: "Genial, ¿y maceta para esa?" },
      { from: "n", text: "Te sugiero una de 25 cm. Te mando fotos de las que hay 📸" },
    ],
    stats: [
      { n: "+350", label: "especies" },
      { n: "En el día", label: "envíos en la ciudad" },
      { n: "15 días", label: "de garantía" },
    ],
    rating: "4,9",
    reviewCount: 189,
    reviews: [
      { name: "Natalia O.", when: "hace 1 semana", text: "Me asesoraron qué plantas poner en un departamento con poca luz. Todas divinas." },
      { name: "Ricardo J.", when: "hace 1 mes", text: "Compré frutales para el patio y me los llevaron al otro día. Excelente." },
      { name: "Daniela W.", when: "hace 2 meses", text: "Hermoso lugar para recorrer y precios muy buenos." },
    ],
    gallery: ["Plantas de interior", "Suculentas y cactus", "Cuidados y riego", "Flores de estación"],
    faqs: [
      { q: "¿Hacen envíos?", a: "Sí, en el día dentro de la ciudad y a localidades cercanas con turno." },
      { q: "¿Me ayudan a elegir?", a: "Sí, contanos cuánta luz tenés y te recomendamos las ideales." },
      { q: "¿Qué pasa si la planta se muere?", a: "Tenés 15 días de garantía siguiendo los cuidados que te damos." },
    ],
  },
};
