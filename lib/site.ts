export const site = {
  name: "Escritorio Jurídico González & Asociados",
  siteUrl: "https://www.tramiteslegalesvalencia.com",
  lawyer: "Abog. Jorge González",
  lawyerFull: "Jorge Elias González Exarcheas",
  tagline: "La solución legal a tu alcance",
  location: "Valencia, Estado Carabobo",
  address: {
    street:
      "Centro Comercial y Profesional Montes de Oca, Av. Montes de Oca, entre Vargas y Rondón, Oficina 222",
    area: "Centro de Valencia, Edo. Carabobo",
    locality: "Valencia",
    region: "Carabobo",
    country: "VE",
  },
  hours: [
    {
      label: "Lunes a viernes",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      label: "Sábados",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "14:00",
    },
  ],
  whatsapp: "584124436264",
  whatsappDisplay: "+58 412-4436264",
  email: "exarcheas16@gmail.com",
  appointmentNote:
    "Las consultas presenciales se atienden con cita previa. Escríbenos por WhatsApp para agendar.",
  university: "Universidad José Antonio Páez",
  graduationYear: "2012",
} as const;

export const addressDisplay = `${site.address.street}. ${site.address.area}.`;

// "19:00" -> "7:00 p. m." (non-breaking spaces keep the time on one line)
const formatTime = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? "a.\u00a0m." : "p.\u00a0m.";
  return `${hour12}:${String(m).padStart(2, "0")}\u00a0${suffix}`;
};

export const hoursLines = site.hours.map(
  (h) => `${h.label}: ${formatTime(h.opens)} – ${formatTime(h.closes)}`,
);

export const hoursDisplay = hoursLines.join(" · ");

export const whatsappUrl = (message?: string) => {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};
