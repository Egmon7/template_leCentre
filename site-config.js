const SITE = {
  name: "Le Centre",
  tagline: "Restaurant · Lounge · Terrasse — Kinshasa",
  reservationPhone: "243843000003",
  deliveryPhone: "243900706706",
  instagram: "https://www.instagram.com/lecentre.kin/",
  facebook: "https://www.facebook.com/61553613835095",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Le+Centre+Restaurant+Rond+point+Forescom+SEDEC+Kinshasa",
  address: "Rond point Forescom, Immeuble SEDEC, 2ème étage, Kinshasa, Congo",
  hours: {
    label: "Lundi – Dimanche",
    lunch: "Déjeuner : 12h – 15h",
    dinner: "Dîner : 18h – 23h",
    note: "Terrasse & lounge ouverts selon la météo",
  },
};

function buildReservationMessage(data) {
  const lines = [
    "Bonjour Le Centre, je souhaite réserver une table :",
    "",
    `Nom : ${data.name}`,
    `Date : ${data.date}`,
    `Heure : ${data.time}`,
    `Personnes : ${data.guests}`,
  ];

  if (data.notes) {
    lines.push(`Demandes spéciales : ${data.notes}`);
  }

  lines.push("", "Merci !");
  return encodeURIComponent(lines.join("\n"));
}

function getReservationUrl(data) {
  return `https://wa.me/${SITE.reservationPhone}?text=${buildReservationMessage(data)}`;
}
